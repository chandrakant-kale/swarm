const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");

const registercontroller = async (req, res) => {
    try {
        const { compName, compEmail, compPhone, compPassword } = req.body;

        if (!compName || !compEmail || !compPhone || !compPassword) {
            return res.status(400).json({
                success: false,
                message: "All feilds are required"
            })
        }

        const newName = compName.trim();
        const newEmail = compEmail.trim().toLowerCase();
        const newPhone = compPhone.replace(/[\s()-]/g, "");
        const newPassword = compPassword;

        if (newName.length < 3 || newName.length > 30) {
            return res.status(400).json({
                success: false,
                message: "Company name must be between 3 and 30 characters"
            });
        }

        // 5. email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (
            newEmail.length > 254 ||
            !emailRegex.test(newEmail)
        ) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address"
            });
        }

        // 5. Phone validation (international format)
        const phoneRegex = /^\+?[1-9]\d{7,14}$/;

        if (!phoneRegex.test(newPhone)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid phone number"
            });
        }
        // password validation
        if (Buffer.byteLength(newPassword, "utf8") > 72) {
            return res.status(400).json({
                success: false,
                message: "Password is too long"
            });
        }

        if (newPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: "Password must be at least 8 characters"
            });
        }
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not configured");
        }


        const hashedPass = await bcrypt.hash(newPassword, 12);

        const result = await pool.query(`
            INSERT INTO companies(username, email, contact, password)
            VALUES ($1, $2, $3, $4)
            RETURNING id, username email`, [newName, newEmail, newPhone, hashedPass]);

        console.log(result.rows[0]);

        const company = result.rows[0];

        const token = jwt.sign(
            { userId: company.id },
            process.env.JWT_SECRET,
            {
                expiresIn: "12h",
                algorithm: "HS256"
            }
        )

        const isProduction = process.env.NODE_ENV === 'production';

        res.cookie("we_swarm", token, {
            httpOnly: true,
            secure: isProduction,
            sameSite: isProduction ? 'none' : 'lax',
            maxAge: 12 * 60 * 60 * 1000
        })

        return res.status(201).json({
            success: true,
            message: "registration successfull",
            company: {
                id: company.id,
                compName: company.username,
                compEmail: company.email,
            }

        })

    } catch (error) {
        console.error("Registration error:", error);

        if (error.code === "23505") {
            return res.status(409).json({
                success: false,
                message: "Company with this email already exists"
            });
        }

        return res.status(500).json({
            success: false,
            message: "internal server error"
        })
    }
}

module.exports = registercontroller;