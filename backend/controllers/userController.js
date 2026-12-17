import validator from 'validator'
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken' 
import userModel from '../models/userModel.js'


const createToken = (id) => {
    // Implementation for creating a JWT token
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '4h' })
}

// Route handlers for user authentication and management
const loginUser = async (req, res) => {
    try {

        const { email, password } = req.body

        // Check if the user exists
        const user = await userModel.findOne({ email })
        if (!user) {
            return res.json({success: false, message: 'User does not exist' })
        } 

        const isMatch = await bcrypt.compare(password, user.password)

        if (!isMatch) {
            const token = createToken(user._id)
            res.json({success: true, message: 'Login successful', token })
        }
        else {
            res.json({success: false, message: 'Invalid credentials' })
        }

    } catch (error) {
        console.log(error)
        res.json({success: false, message:error.message })
    }

}

// Route handler for user registration
const registerUser = async (req, res) => {

    try {

        const { name, email, password } = req.body

        // Check if the user already exists
        const exists = await userModel.findOne({ email })
        if (exists) {
            return res.json({success: false, message: 'User already exists' })
        }

        // Validate email format and password strength
         if (!validator.isEmail(email)) {
            return res.json({success: false, message: 'Invalid email format' })
         }

         if (password.length < 8) {
            return res.json({success: false, message: 'Please enter a stronger password (at least 8 characters)' })
         }

        // Hashing user password before saving to the database
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        // Create a new user instance
        const newUser = new userModel({
            name,
            email,
            password: hashedPassword
        })

        // Save the new user to the database
        const user = await newUser.save()

        const token = createToken(user._id)

        res.json({success: true, message: 'User registered successfully', token, userId: user._id })


    } catch (error) {
        console.log(error)
        res.json({success: false, message:error.message })
    }

}


// Route for admin login
const adminLogin = async (req, res) => {

    try {

        const { email, password } = req.body

        // Check if the provided credentials match the admin credentials
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign({ email, password }, process.env.JWT_SECRET, { expiresIn: '12h' })
            res.json({success: true, message: 'Admin login successful', token })
        } else {
            res.json({success: false, message: 'Invalid admin credentials' })
        }

    } catch (error) {
        console.log(error)
        res.json({success: false, message:error.message })
    }   

}

export { loginUser, registerUser, adminLogin }
