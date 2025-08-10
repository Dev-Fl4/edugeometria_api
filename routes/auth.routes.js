import express from 'express';
import authController from '../controllers/auth.controller.js';
import verifyToken from '../middlewares/jwt.middleware.js';


const authRoutes = express.Router();

authRoutes
.post('/register', authController.register)
.post('/login', authController.login)
.get('/userdata/:user_id', verifyToken,authController.userData)
.get('/check-email', authController.checkEmail)
.get('/verify-token', authController.verifyEmail)


export default authRoutes;