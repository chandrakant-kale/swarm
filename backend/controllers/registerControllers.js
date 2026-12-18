
const registercontroller = async (req, res) => {
    try {
        const { compName, compEmail, compPhone, compPassword } = req.body;

        if (!compName || !compEmail || !compPhone || !compPassword) {
            return res.status(400).json({
                success: false,
                message: "all feilds are required"
            })
        }

        return res.status(201).json({
            success:true,
            message:"registration successfull",
            
        })

    } catch (error) {
        console.log(error);
        
        return res.status(500).json({
            success:false,
            message:"internal server error"
        })
    }
}

module.exports = registercontroller;