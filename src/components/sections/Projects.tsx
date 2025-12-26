'use client';

import { motion } from 'framer-motion';
import { SectionTitle, ProjectCard } from '@/components/ui';

const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A full-featured e-commerce solution with real-time inventory, payment processing, and admin dashboard. Built for scale with microservices architecture.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop',
    tags: ['Next.js', 'Node.js', 'PostgreSQL', 'Stripe'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/dhruvjain',
    ribbonText: 'Featured',
    ribbonColor: 'cyan' as const,
  },
  {
    title: 'AI Task Manager',
    description:
      'Smart task management app with AI-powered prioritization and scheduling. Uses machine learning to optimize your workflow.',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=500&fit=crop',
    tags: ['React', 'Python', 'TensorFlow', 'MongoDB'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/dhruvjain',
    ribbonText: 'AI Powered',
    ribbonColor: 'pink' as const,
  },
  {
    title: 'Real-Time Chat App',
    description:
      'Scalable chat application supporting millions of concurrent users with end-to-end encryption and rich media sharing.',
    image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800&h=500&fit=crop',
    tags: ['React Native', 'Socket.io', 'Redis', 'AWS'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/dhruvjain',
    ribbonText: 'Mobile',
    ribbonColor: 'yellow' as const,
  },
  {
    title: 'DevOps Dashboard',
    description:
      'Centralized monitoring and deployment dashboard for microservices. Real-time metrics, logs, and one-click deployments.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop',
    tags: ['Vue.js', 'Docker', 'Kubernetes', 'Grafana'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/dhruvjain',
    ribbonText: 'DevOps',
    ribbonColor: 'cyan' as const,
  },
  {
    title: 'Finance Tracker',
    description:
      'Personal finance management with bank integrations, budget tracking, and predictive analytics for smarter spending.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=500&fit=crop',
    tags: ['Next.js', 'Plaid', 'PostgreSQL', 'Chart.js'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/dhruvjain',
    ribbonText: 'FinTech',
    ribbonColor: 'yellow' as const,
  },
  {
    title: 'Social Media Analytics',
    description:
      'Comprehensive analytics platform for social media managers. Track engagement, sentiment analysis, and competitor insights.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',
    tags: ['React', 'Node.js', 'MongoDB', 'D3.js'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://github.com/dhruvjain',
    ribbonText: 'Analytics',
    ribbonColor: 'pink' as const,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-neo-grid">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="mb-12 text-center">
          <SectionTitle color="yellow">My Projects</SectionTitle>
          <motion.p
            className="mt-6 text-lg text-neo-black max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            viewport={{ once: true }}
          >
            A selection of my recent work. Each project represents a unique
            challenge and innovative solution.
          </motion.p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} {...project} index={index} />
          ))}
        </div>

        {/* View More */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <a
            href="https://github.com/dhruvjain"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <motion.div
              className="border-4 border-neo-black bg-neo-white px-8 py-4 font-bold uppercase"
              style={{ boxShadow: '8px 8px 0px 0px #000000' }}
              whileHover={{
                x: -2,
                y: -2,
                boxShadow: '10px 10px 0px 0px #000000',
              }}
            >
              View All Projects on GitHub →
            </motion.div>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
