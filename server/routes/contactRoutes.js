import express from 'express';
import {
    createMessage,
    getMessages,
    markMessageRead,
    deleteMessage,
} from '../controllers/contactController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/').post(createMessage).get(protect, getMessages);
router.route('/:id').put(protect, markMessageRead).delete(protect, deleteMessage);

export default router;
