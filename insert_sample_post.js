import prisma from './lib/prisma.js';

async function main() {
    console.log('Inserting sample blog post...');

    // Get the superadmin user to use as author
    const author = await prisma.user.findUnique({
        where: { email: 'superadmin@admin.com' }
    });

    if (!author) {
        console.error('Superadmin not found. Please run seed.js first.');
        return;
    }

    const post = await prisma.blogPost.upsert({
        where: { slug: 'sustainable-farming-future-boar-agro' },
        update: {},
        create: {
            title: 'The Future of Sustainable Agriculture in West Africa',
            slug: 'sustainable-farming-future-boar-agro',
            excerpt: 'Exploring how Boar Agro is leading the charge in implementing eco-friendly farming practices that empower local communities.',
            content: `
                <h2>Embracing the Green Revolution</h2>
                <p>Agriculture has always been the backbone of West Africa's economy. However, the traditional methods are no longer sufficient to meet the growing demand for food while preserving our natural resources. At <strong>Boar Agro</strong>, we believe the answer lies in <em>Sustainable Intensification</em>.</p>
                
                <h3>Key Strategies for Sustainability</h3>
                <ul>
                    <li><strong>Regenerative Soil Management</strong>: Moving away from chemical-heavy fertilizers towards organic composting and crop rotation.</li>
                    <li><strong>Water Conservation</strong>: Implementing drip irrigation systems that reduce water waste by up to 60%.</li>
                    <li><strong>Agroforestry</strong>: Integrating trees into cropping systems to improve biodiversity and soil health.</li>
                </ul>

                <blockquote>
                    "Sustainable agriculture is not just a trend for us; it is a necessity for the survival of our ecosystems and the prosperity of our farmers."
                    <br/>— Boar Agro Leadership Team
                </blockquote>

                <h3>Empowering Local Smallholders</h3>
                <p>By providing access to modern technology and sustainable practices, we are not just growing crops; we are growing futures. Our network of farmers has seen a 30% increase in yields while reducing their environmental footprint.</p>
                
                <p>Join us on this journey as we continue to innovate and lead the agro-commodity market towards a greener, more sustainable horizon.</p>
            `,
            image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?q=80&w=2070&auto=format&fit=crop',
            category: 'Sustainability',
            tags: ['Agriculture', 'GreenTech', 'WestAfrica'],
            published: true,
            authorId: author.id
        }
    });

    console.log('Sample blog post created/updated:', post.title);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
