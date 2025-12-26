'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle, XCircle } from 'lucide-react';
import {
  SectionTitle,
  BrutalistButton,
  BrutalistInput,
  BrutalistTextarea,
} from '@/components/ui';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitStatus('success');
        reset();
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Section Title */}
        <div className="mb-12 text-center">
          <SectionTitle color="pink">Get In Touch</SectionTitle>
          <motion.p
            className="mt-6 text-lg text-neo-black max-w-xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Have a project in mind? Let's work together to create something
            amazing. Drop me a message and I'll get back to you ASAP.
          </motion.p>
        </div>

        {/* Contact Form */}
        <motion.div
          className="bg-neo-white border-6 border-neo-black p-6 md:p-10"
          style={{ boxShadow: '12px 12px 0px 0px #000000' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Name & Email Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BrutalistInput
                label="Your Name"
                placeholder="John Doe"
                {...register('name')}
                error={errors.name?.message}
              />
              <BrutalistInput
                label="Email Address"
                type="email"
                placeholder="john@example.com"
                {...register('email')}
                error={errors.email?.message}
              />
            </div>

            {/* Subject */}
            <BrutalistInput
              label="Subject"
              placeholder="Project Inquiry"
              {...register('subject')}
              error={errors.subject?.message}
            />

            {/* Message */}
            <BrutalistTextarea
              label="Your Message"
              placeholder="Tell me about your project..."
              {...register('message')}
              error={errors.message?.message}
            />

            {/* Submit Button */}
            <BrutalistButton
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <motion.div
                    className="inline-block w-5 h-5 border-3 border-neo-black border-t-transparent mr-2"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2 inline" />
                  Send Message
                </>
              )}
            </BrutalistButton>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <motion.div
                className="flex items-center gap-3 p-4 bg-green-100 border-4 border-neo-black"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <CheckCircle className="w-6 h-6 text-green-600" />
                <span className="font-bold text-neo-black">
                  Message sent successfully! I'll get back to you soon.
                </span>
              </motion.div>
            )}

            {submitStatus === 'error' && (
              <motion.div
                className="flex items-center gap-3 p-4 bg-red-100 border-4 border-neo-black"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <XCircle className="w-6 h-6 text-red-600" />
                <span className="font-bold text-neo-black">
                  Something went wrong. Please try again or email me directly.
                </span>
              </motion.div>
            )}
          </form>
        </motion.div>

        {/* Alternative Contact */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-neo-black">
            Or reach out directly at{' '}
            <a
              href="mailto:hello@dhruvjain.dev"
              className="font-bold underline decoration-4 decoration-neo-cyan hover:bg-neo-cyan transition-colors px-1"
            >
              hello@dhruvjain.dev
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
