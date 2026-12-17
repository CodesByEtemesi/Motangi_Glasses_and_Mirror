import jwt from 'jsonwebtoken'

const adminAuth = async (req, res, next) => { 
    try {
        const { token } = req.headers // Assuming the token is sent in the request headers
        if (!token) {
            return res.status(401).json({ success: false, message: 'Not authorized, login again' })
        }

        const token_decoded = jwt.verify(token, process.env.JWT_SECRET)
        if (!token_decoded || token_decoded.email !== process.env.ADMIN_EMAIL || token_decoded.password !== process.env.ADMIN_PASSWORD) {
            return res.status(401).json({ success: false, message: 'Not authorized, login again' })

        }
        next() // Proceed to the next middleware/route handler

    } catch (error) {
        console.log(error)
        res.json({success: false, message:error.message })
    }
}

export default adminAuth