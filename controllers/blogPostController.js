import prisma from '../lib/prisma.js';

const slugify = (text) => {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '-')     // Replace spaces with -
        .replace(/[^\w-]+/g, '')  // Remove all non-word chars
        .replace(/--+/g, '-');    // Replace multiple - with single -
};

export const getBlogPosts = async (req, res) => {
    try {
        const { published } = req.query;
        const whereClause = {};
        
        if (published !== undefined) {
            whereClause.published = published === 'true';
        }

        const posts = await prisma.blogPost.findMany({
            where: whereClause,
            include: {
                author: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            },
            orderBy: {
                createdAt: 'desc'
            }
        });
        res.json(posts);
    } catch (error) {
        console.error('Error fetching blog posts:', error);
        res.status(500).json({ error: 'Failed to fetch blog posts' });
    }
};

export const getBlogPostBySlug = async (req, res) => {
    try {
        const post = await prisma.blogPost.findUnique({
            where: { slug: req.params.slug },
            include: {
                author: {
                    select: {
                        id: true,
                        name: true,
                        email: true
                    }
                }
            }
        });
        if (!post) return res.status(404).json({ error: 'Blog post not found' });
        res.json(post);
    } catch (error) {
        console.error('Error fetching blog post:', error);
        res.status(500).json({ error: 'Failed to fetch blog post' });
    }
};

export const createBlogPost = async (req, res) => {
    try {
        const { title, content, excerpt, image, category, tags, published } = req.body;
        
        // Use ID from authenticated user
        const authorId = req.user.id; 

        const slug = req.body.slug || slugify(title);

        const post = await prisma.blogPost.create({
            data: {
                title,
                slug,
                content,
                excerpt,
                image,
                category,
                tags: tags || [],
                published: published || false,
                authorId
            },
        });
        res.status(201).json(post);
    } catch (error) {
        console.error('Error creating blog post:', error);
        res.status(400).json({ error: 'Failed to create blog post. Slug might already exist.' });
    }
};

export const updateBlogPost = async (req, res) => {
    try {
        const { title, content, excerpt, image, category, tags, published, slug } = req.body;
        
        const updateData = {
            title,
            content,
            excerpt,
            image,
            category,
            tags,
            published
        };

        if (slug) {
            updateData.slug = slug;
        } else if (title) {
            // Optional: update slug if title changes and no slug provided? 
            // Usually it's better to keep slug stable once published.
        }

        const post = await prisma.blogPost.update({
            where: { id: req.params.id },
            data: updateData,
        });
        res.json(post);
    } catch (error) {
        console.error('Error updating blog post:', error);
        res.status(400).json({ error: 'Failed to update blog post' });
    }
};

export const deleteBlogPost = async (req, res) => {
    try {
        await prisma.blogPost.delete({
            where: { id: req.params.id },
        });
        res.status(204).send();
    } catch (error) {
        console.error('Error deleting blog post:', error);
        res.status(400).json({ error: 'Failed to delete blog post' });
    }
};
