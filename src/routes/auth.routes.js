import { Router } from 'express';
import { login, register, logout, profile, updateProfile, getPublicProfile } from '../controllers/auth.controller.js';
import { authRequired } from '../middleware/auth.middleware.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/profile', authRequired, profile);
router.put('/profile', authRequired, updateProfile);

router.get('/public/:username', getPublicProfile);

export default router;
