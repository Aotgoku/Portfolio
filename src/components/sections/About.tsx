'use client';

import { motion } from 'framer-motion';
import {
  Code2,
  Database,
  Server,
  Globe,
  Palette,
  Terminal,
  Layers,
  Cloud,
  GitBranch,
  Cpu,
  Smartphone,
  Zap,
} from 'lucide-react';
import { SectionTitle, SkillBox } from '@/components/ui';

const frontendSkills = [
  { name: 'React', icon: Code2 },
  { name: 'Next.js', icon: Globe },
  { name: 'TypeScript', icon: Terminal },
  { name: 'Tailwind CSS', icon: Palette },
  { name: 'Redux', icon: Layers },
  { name: 'React Native', icon: Smartphone },
];

const backendSkills = [
  { name: 'Node.js', icon: Server },
  { name: 'Express', icon: Zap },
  { name: 'Python', icon: Code2 },
  { name: 'Django', icon: Server },
  { name: 'PostgreSQL', icon: Database },
  { name: 'MongoDB', icon: Database },
];

const devopsSkills = [
  { name: 'Docker', icon: Cloud },
  { name: 'AWS', icon: Cloud },
  { name: 'Git', icon: GitBranch },
  { name: 'Linux', icon: Terminal },
  { name: 'CI/CD', icon: Cpu },
  { name: 'Nginx', icon: Server },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="mb-12">
          <SectionTitle color="cyan">About Me</SectionTitle>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Bio */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <div
              className="bg-neo-white border-4 border-neo-black p-6"
              style={{ boxShadow: '8px 8px 0px 0px #000000' }}
            >
              <p className="text-lg text-neo-black leading-relaxed mb-4">
                I'm a <strong>passionate fullstack developer</strong> with a knack
                for building robust, scalable applications. With expertise spanning
                the entire development stack, I transform complex problems into
                elegant solutions.
              </p>
              <p className="text-lg text-neo-black leading-relaxed mb-4">
                My journey in tech started with a curiosity about how things work,
                which quickly evolved into a career building{' '}
                <span className="bg-neo-yellow px-1 font-bold">
                  production-ready applications
                </span>{' '}
                for startups and enterprises alike.
              </p>
              <p className="text-lg text-neo-black leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies,
                contributing to open source, or sharing knowledge with the developer
                community.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: '5+', label: 'Years Experience' },
                { value: '50+', label: 'Projects' },
                { value: '30+', label: 'Happy Clients' },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="bg-neo-white border-4 border-neo-black p-4 text-center"
                  style={{ boxShadow: '4px 4px 0px 0px #000000' }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{
                    y: -4,
                    boxShadow: '8px 8px 0px 0px #000000',
                  }}
                >
                  <div className="text-3xl font-black text-neo-black">
                    {stat.value}
                  </div>
                  <div className="text-xs font-bold uppercase text-neo-black mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills */}
          <div className="space-y-8">
            {/* Frontend */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="relative mb-4">
                <div
                  className="inline-block bg-neo-yellow border-4 border-neo-black px-4 py-2 font-bold uppercase"
                  style={{
                    transform: 'rotate(-3deg)',
                    boxShadow: '4px 4px 0px 0px #000000',
                  }}
                >
                  Frontend
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mb-4">
                {['APIs', 'FRAMEWORKS', 'LIBRARIES'].map((cat) => (
                  <span
                    key={cat}
                    className="border-2 border-neo-black bg-neo-cyan px-3 py-1 text-xs font-bold uppercase"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <div className="space-y-0">
                {frontendSkills.map((skill, index) => (
                  <SkillBox
                    key={skill.name}
                    icon={skill.icon}
                    name={skill.name}
                    index={index}
                  />
                ))}
              </div>
            </motion.div>

            {/* Backend */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="relative mb-4">
                <div
                  className="inline-block bg-neo-pink border-4 border-neo-black px-4 py-2 font-bold uppercase text-neo-white"
                  style={{
                    transform: 'rotate(-3deg)',
                    boxShadow: '4px 4px 0px 0px #000000',
                  }}
                >
                  Backend
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mb-4">
                {['APIs', 'FRAMEWORKS', 'DATABASES'].map((cat) => (
                  <span
                    key={cat}
                    className="border-2 border-neo-black bg-neo-yellow px-3 py-1 text-xs font-bold uppercase"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <div className="space-y-0">
                {backendSkills.map((skill, index) => (
                  <SkillBox
                    key={skill.name}
                    icon={skill.icon}
                    name={skill.name}
                    index={index}
                  />
                ))}
              </div>
            </motion.div>

            {/* DevOps */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="relative mb-4">
                <div
                  className="inline-block bg-neo-yellow border-4 border-neo-black px-4 py-2 font-bold uppercase"
                  style={{
                    transform: 'rotate(-3deg)',
                    boxShadow: '4px 4px 0px 0px #000000',
                  }}
                >
                  DevOps
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mb-4">
                {['CONTAINERS', 'INFRASTRUCTURE', 'SYSTEMS'].map((cat) => (
                  <span
                    key={cat}
                    className="border-2 border-neo-black bg-neo-cyan px-3 py-1 text-xs font-bold uppercase"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <div className="space-y-0">
                {devopsSkills.map((skill, index) => (
                  <SkillBox
                    key={skill.name}
                    icon={skill.icon}
                    name={skill.name}
                    index={index}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
