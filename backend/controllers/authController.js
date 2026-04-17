const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        if(!username || !email || !password) {
            return res.status(400).json({ message: 'All fields are required' });
        }

        const existingUser = await User.findByEmail(email);
        if(existingUser) {
            return res.status(400).json({ error: 'Email already in use' });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const userRole = await 'user' //Forse user for public registration
        const userID = await User.create(username, email, passwordHash, userRole);

        res.status(201).json({ message: 'User registered successfully', userId: userID });
    } catch (error) {
        console.error('Error in register controller:', error);
        res.status(500).json({ error: 'Server error' });
    }
};

exports.login = async (req, res) => {
    try {
        const {email, password } = req.body;

        if(!email || !password) {
        return res.status(400).json({error: 'Email and password are required'});
        }

        const user = await User.findByEmail(email);
        if(!user) {
            return res.status(401).json({error: 'Invalid email or password'});
        }

        const isMatch = await bcrypt.compare(password, user.password_hash);
        if(!isMatch) {
            return res.status(401).json({error: 'Invalid email or password'});
        }

        const payload = {
            id: user.id,
            role: user.role
        };

        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1d' });

        //Setting HTTPOnly cookie with the token for security
        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production', //Use secure cookies in production
            sameSite: 'lax',
            maxAge: 24 * 60 * 60 * 1000 //1 day
        });

        res.json({ 
            message: 'Login successful', 
            user: { 
                id: user.id, 
                username: user.username, 
                email: user.email, 
                role: user.role 
            } 
        });
    } catch (error) {
        console.error('Error in login controller:', error);
        res.status(500).json({ error: 'Internal Server error' });
    }   
};

exports.logout = (req, res) => {
    res.clearCookie('token');
        res.json({ message: 'Logout successful' });
};