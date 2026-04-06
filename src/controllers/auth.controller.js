import { User } from '../models/user.model.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'supersecret';

export const register = async (req, res) => {
    try {
        const { username, email, password, layout_type, description, socialMedia } = req.body;
        
        const userExists = await User.findOne({ $or: [{ email }, { username }] });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists with this email or username' });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            email,
            password: passwordHash,
            layout_type: layout_type || 'Google',
            description: description || "",
            socialMedia: socialMedia || {}
        });

        const savedUser = await newUser.save();

        const token = jwt.sign({ id: savedUser._id }, JWT_SECRET, { expiresIn: '1d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });

        res.status(201).json({
            id: savedUser._id,
            username: savedUser.username,
            email: savedUser.email,
            layout_type: savedUser.layout_type,
            description: savedUser.description,
            socialMedia: savedUser.socialMedia
        });

    } catch (error) {
        console.error("Register Error:", error);
        res.status(500).json({ message: 'Error registering user' });
    }
};

export const login = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        
        const finder = email ? { email } : { username };
        const userFound = await User.findOne(finder);
        
        if (!userFound) {
            return res.status(400).json({ message: 'User not found' });
        }

        const isMatch = await bcrypt.compare(password, userFound.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Incorrect password' });
        }

        const token = jwt.sign({ id: userFound._id }, JWT_SECRET, { expiresIn: '1d' });

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });

        res.json({
            id: userFound._id,
            username: userFound.username,
            email: userFound.email,
            layout_type: userFound.layout_type,
            description: userFound.description,
            socialMedia: userFound.socialMedia
        });

    } catch (error) {
        console.error("Login Error:", error);
        res.status(500).json({ message: 'Error logging in user' });
    }
};

export const logout = (req, res) => {
    res.cookie('token', "", {
        expires: new Date(0),
        httpOnly: true,
    });
    return res.sendStatus(200);
};

export const profile = async (req, res) => {
    try {
        const userFound = await User.findById(req.user.id);
        if (!userFound) return res.status(400).json({ message: 'User not found' });

        return res.json({
            id: userFound._id,
            username: userFound.username,
            email: userFound.email,
            layout_type: userFound.layout_type,
            description: userFound.description,
            socialMedia: userFound.socialMedia
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching profile' });
    }
};

export const updateProfile = async (req, res) => {
    try {
        const { username, email, currentPassword, newPassword, layout_type, description, socialMedia } = req.body;
        
        const userFound = await User.findById(req.user.id);
        if (!userFound) return res.status(400).json({ message: 'User not found' });

        if (username && username !== userFound.username) {
            const existingUser = await User.findOne({ username });
            if (existingUser) return res.status(400).json({ message: 'Username is already taken' });
            userFound.username = username;
        }

        if (email && email !== userFound.email) {
            const existingEmail = await User.findOne({ email });
            if (existingEmail) return res.status(400).json({ message: 'Email is already in use' });
            userFound.email = email;
        }

        if (newPassword) {
            console.log("Intentando cambiar contraseña...");
            if (!currentPassword) return res.status(400).json({ message: 'Current password is required to set a new one' });
            
            const isMatch = await bcrypt.compare(currentPassword, userFound.password);
            if (!isMatch) {
                console.log("Password actual NO coincide");
                return res.status(400).json({ message: 'Incorrect current password' });
            }

            console.log("Password actual correcta, procediendo al cambio");
            const passwordHash = await bcrypt.hash(newPassword, 10);
            userFound.password = passwordHash;
        }

        if (layout_type) {
            userFound.layout_type = layout_type;
        }

        if (description !== undefined) {
            userFound.description = description;
            userFound.markModified('description');
        }

        if (socialMedia) {
            userFound.socialMedia = { ...userFound.socialMedia, ...socialMedia };
            userFound.markModified('socialMedia');
        }
        
        await userFound.save();

        return res.json({
            id: userFound._id,
            username: userFound.username,
            email: userFound.email,
            layout_type: userFound.layout_type,
            description: userFound.description,
            socialMedia: userFound.socialMedia,
            message: 'Profile updated successfully'
        });
    } catch (error) {
        console.error("Update Error:", error);
        res.status(500).json({ message: 'Error updating profile' });
    }
};

export const getPublicProfile = async (req, res) => {
    try {
        const { username } = req.params;
        const userFound = await User.findOne({ username });
        
        if (!userFound) return res.status(404).json({ message: 'User not found' });

        return res.json({
            username: userFound.username,
            layout_type: userFound.layout_type,
            description: userFound.description,
            socialMedia: userFound.socialMedia
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching public profile' });
    }
};
