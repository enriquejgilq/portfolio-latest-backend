import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    layout_type: {
        type: String,
        enum: ['Google', 'Instagram', 'Facebook', 'X', 'Twitter'],
        default: 'Google'
    }
}, {
    timestamps: true
});

export const User = mongoose.model('User', userSchema);
