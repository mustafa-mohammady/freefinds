import express, { Router } from 'express';
import { login, logout, me, signup } from '../controller/authController';

export const authRoutes = Router();

// express.json() only on our routes: Better Auth's own routes read the body themselves
authRoutes.post('/signup', express.json(), signup);
authRoutes.post('/login', express.json(), login);
authRoutes.post('/logout', logout);
authRoutes.get('/me', me);
