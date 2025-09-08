import express from 'express';
import { submitReview, getApprovedTestimonials } from '../controllers/testimonialController.js';
import { protect } from '../middleware/auth.js';


const testimonialRouter = express.Router();


testimonialRouter.post('/reviews', protect, submitReview);
testimonialRouter.get('/getreview', getApprovedTestimonials);

export default testimonialRouter;
