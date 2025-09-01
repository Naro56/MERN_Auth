import express from 'express'
import User from '../models/user.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'


const router = express.Router()


// POST /api/auth/signup
router.post('/signup', async (req, res) => {
try{
const { username, email, password } = req.body
if(!username || !email || !password) return res.status(400).json({ message: 'Missing fields' })


const existing = await User.findOne({ $or: [{ username }, { email }] })
if(existing) return res.status(400).json({ message: 'User already exists' })


const salt = await bcrypt.genSalt(10)
const hash = await bcrypt.hash(password, salt)


const user = new User({ username, email, password: hash })
await user.save()
res.status(201).json({ message: 'User created' })
}catch(err){
console.error(err)
res.status(500).json({ message: 'Server error' })
}
})


// POST /api/auth/login
router.post('/login', async (req, res) => {
try{
const { username, password } = req.body
if(!username || !password) return res.status(400).json({ message: 'Missing fields' })


const user = await User.findOne({ username })
if(!user) return res.status(400).json({ message: 'Invalid credentials' })


const isMatch = await bcrypt.compare(password, user.password)
if(!isMatch) return res.status(400).json({ message: 'Invalid credentials' })


const payload = { id: user._id, username: user.username }
const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' })


res.json({ token })
}catch(err){
console.error(err)
res.status(500).json({ message: 'Server error' })
}
})

export default router