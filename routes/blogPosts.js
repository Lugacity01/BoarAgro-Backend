import express from 'express';
import { 
    getBlogPosts, 
    getBlogPostBySlug, 
    createBlogPost, 
    updateBlogPost, 
    deleteBlogPost 
} from '../controllers/blogPostController.js';
import { authenticateToken } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/', getBlogPosts);
router.get('/:slug', getBlogPostBySlug);

// Private routes (admin restricted)
router.post('/', authenticateToken, createBlogPost);
router.put('/:id', authenticateToken, updateBlogPost);
router.delete('/:id', authenticateToken, deleteBlogPost);

export default router;
