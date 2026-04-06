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
    },
    description: {
        type: String,
        default: ""
    },
    socialMedia: {
        github: { type: String, default: "" },
        linkedin: { type: String, default: "" },
        twitter: { type: String, default: "" },
        instagram: { type: String, default: "" },
        facebook: { type: String, default: "" }
    }
}, {
    timestamps: true
});

export const User = mongoose.model('User', userSchema);
