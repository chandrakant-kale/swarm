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
        const newEmail = compEmail.trim();
        const newPhone = compPhone.trim();
        const newPassword = compPassword.trim();

        if (newName.length < 3 || newName.length > 30) {
            return res.status(400).json({
                success: false,
                message: "Username must be between 3 and 30 characters"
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
            RETURNING id, username`, [newName, newEmail, newPhone, hashedPass]);

        console.log(result.rows[0]);

        const uId = result.rows[0].id;

        const token = jwt.sign(
            { userId: uId },
            process.env.JWT_SECRET,
            {
                expiresIn: "12h",
                algorithm: "HS256"
            }
        )

        const isProduction = process.env.isProduction === 'production';

        res.cookie("we_swarm", token, {
            httpOnly: true,
            secure: isProduction,
            samesite: isProduction ? 'none' : 'lax',
            maxAge: 12 * 60 * 60 * 1000
        })

        return res.status(201).json({
            success: true,
            message: "registration successfull",

        })

    } catch (error) {
        console.log(error);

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