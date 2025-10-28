import express from 'express';
import { sendMessage } from '../controllers/contactController.js';

const router = express.Router();

router.post('/send', sendMessage); // POST request to store messages

export default router;
