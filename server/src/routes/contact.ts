import { Router, Request, Response } from 'express';
import { z } from 'zod';
import Contact from '../models/Contact';
import { sendEmail } from '../utils/email';

const router = Router();

// Validation schema
const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  subject: z.string().min(5).max(200),
  message: z.string().min(10).max(5000),
});

// POST /api/contact - Submit contact form
router.post('/', async (req: Request, res: Response) => {
  try {
    // Validate input
    const validatedData = contactSchema.parse(req.body);

    // Save to database
    const contact = new Contact(validatedData);
    await contact.save();

    // Send email notification
    try {
      await sendEmail({
        to: process.env.EMAIL_TO || 'hello@dhruvjain.dev',
        subject: `New Contact: ${validatedData.subject}`,
        html: `
          <div style="font-family: 'Arial', sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: #000; padding: 20px; text-align: center;">
              <h1 style="color: #00D9FF; margin: 0; font-size: 24px;">NEW MESSAGE</h1>
            </div>
            <div style="background: #fff; padding: 30px; border: 4px solid #000;">
              <p><strong>From:</strong> ${validatedData.name}</p>
              <p><strong>Email:</strong> ${validatedData.email}</p>
              <p><strong>Subject:</strong> ${validatedData.subject}</p>
              <hr style="border: 2px solid #000; margin: 20px 0;" />
              <p><strong>Message:</strong></p>
              <p style="background: #f5f5f5; padding: 15px; border: 2px solid #000;">
                ${validatedData.message.replace(/\n/g, '<br>')}
              </p>
            </div>
            <div style="background: #FFD600; padding: 15px; text-align: center; border: 4px solid #000; border-top: none;">
              <p style="margin: 0; font-weight: bold;">Portfolio Contact Form</p>
            </div>
          </div>
        `,
      });
    } catch (emailError) {
      console.error('Email sending failed:', emailError);
      // Don't fail the request if email fails
    }

    res.status(201).json({
      message: 'Message sent successfully!',
      id: contact._id,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        error: 'Validation failed',
        details: error.errors,
      });
    }

    console.error('Contact form error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
});

// GET /api/contact - Get all messages (protected, for admin)
router.get('/', async (req: Request, res: Response) => {
  try {
    // In production, add authentication middleware
    const messages = await Contact.find()
      .sort({ createdAt: -1 })
      .limit(100);

    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
});

export default router;
