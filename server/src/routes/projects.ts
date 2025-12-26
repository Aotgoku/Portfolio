import { Router, Request, Response } from 'express';
import Project from '../models/Project';

const router = Router();

// Sample project data for seeding
const sampleProjects = [
  {
    title: 'E-Commerce Platform',
    slug: 'e-commerce-platform',
    description:
      'A full-featured e-commerce solution with real-time inventory, payment processing, and admin dashboard. Built for scale with microservices architecture.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/dhruvjain',
    ribbonText: 'Featured',
    ribbonColor: 'cyan',
    featured: true,
    order: 1,
  },
  {
    title: 'AI Task Manager',
    slug: 'ai-task-manager',
    description:
      'Smart task management app with AI-powered prioritization and scheduling. Uses machine learning to optimize your workflow.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=500&fit=crop',
    tags: ['React', 'Python', 'TensorFlow', 'MongoDB'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/dhruvjain',
    ribbonText: 'AI Powered',
    ribbonColor: 'pink',
    featured: true,
    order: 2,
  },
  {
    title: 'Real-Time Chat App',
    slug: 'real-time-chat-app',
    description:
      'Scalable chat application supporting millions of concurrent users with end-to-end encryption and rich media sharing.',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=500&fit=crop',
    tags: ['React Native', 'Socket.io', 'Redis', 'AWS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/dhruvjain',
    ribbonText: 'Mobile',
    ribbonColor: 'yellow',
    featured: true,
    order: 3,
  },
  {
    title: 'DevOps Dashboard',
    slug: 'devops-dashboard',
    description:
      'Centralized monitoring and deployment dashboard for microservices. Real-time metrics, logs, and one-click deployments.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    tags: ['Vue.js', 'Docker', 'Kubernetes', 'Grafana'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/dhruvjain',
    ribbonText: 'DevOps',
    ribbonColor: 'cyan',
    featured: false,
    order: 4,
  },
  {
    title: 'Finance Tracker',
    slug: 'finance-tracker',
    description:
      'Personal finance management with bank integrations, budget tracking, and predictive analytics for smarter spending.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop',
    tags: ['Next.js', 'Plaid', 'PostgreSQL', 'Chart.js'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/dhruvjain',
    ribbonText: 'FinTech',
    ribbonColor: 'yellow',
    featured: false,
    order: 5,
  },
  {
    title: 'Social Media Analytics',
    slug: 'social-media-analytics',
    description:
      'Comprehensive analytics platform for social media managers. Track engagement, sentiment analysis, and competitor insights.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',
    tags: ['React', 'Node.js', 'MongoDB', 'D3.js'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/dhruvjain',
    ribbonText: 'Analytics',
    ribbonColor: 'pink',
    featured: false,
    order: 6,
  },
];

// GET /api/projects - Get all projects
router.get('/', async (req: Request, res: Response) => {
  try {
    let projects = await Project.find().sort({ featured: -1, order: 1 });

    // If no projects in DB, return sample data
    if (projects.length === 0) {
      return res.json(sampleProjects);
    }

    res.json(projects);
  } catch (error) {
    console.error('Error fetching projects:', error);
    // Return sample data on error
    res.json(sampleProjects);
  }
});

// GET /api/projects/featured - Get featured projects
router.get('/featured', async (req: Request, res: Response) => {
  try {
    let projects = await Project.find({ featured: true }).sort({ order: 1 }).limit(6);

    if (projects.length === 0) {
      return res.json(sampleProjects.filter((p) => p.featured));
    }

    res.json(projects);
  } catch (error) {
    console.error('Error fetching featured projects:', error);
    res.json(sampleProjects.filter((p) => p.featured));
  }
});

// GET /api/projects/:slug - Get single project
router.get('/:slug', async (req: Request, res: Response) => {
  try {
    const { slug } = req.params;
    let project = await Project.findOne({ slug });

    if (!project) {
      // Check sample data
      const sampleProject = sampleProjects.find((p) => p.slug === slug);
      if (sampleProject) {
        return res.json(sampleProject);
      }
      return res.status(404).json({ error: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({ error: 'Failed to fetch project' });
  }
});

// POST /api/projects/seed - Seed database with sample projects
router.post('/seed', async (req: Request, res: Response) => {
  try {
    // Clear existing projects
    await Project.deleteMany({});

    // Insert sample projects
    const projects = await Project.insertMany(sampleProjects);

    res.json({
      message: 'Database seeded successfully',
      count: projects.length,
    });
  } catch (error) {
    console.error('Error seeding projects:', error);
    res.status(500).json({ error: 'Failed to seed database' });
  }
});

export default router;
