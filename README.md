<<<<<<< HEAD
# Dhruv Jain Portfolio

A **NEO-BRUTALISM** styled portfolio website built with Next.js 14, TypeScript, and Express.

![Neo-Brutalism Design](https://img.shields.io/badge/Design-Neo--Brutalism-black?style=flat-square&labelColor=00D9FF)
![Next.js 14](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?style=flat-square&logo=typescript)
![Express](https://img.shields.io/badge/Express-4.x-green?style=flat-square&logo=express)

## 🎨 Design System

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Black | `#000000` | Borders, text, shadows |
| Cyan | `#00D9FF` | Primary CTA, highlights |
| Yellow | `#FFD600` | Badges, banners |
| Pink/Magenta | `#FF00FF` | Emphasis, accents |
| White | `#FFFFFF` | Backgrounds, cards |
| Grid | `#F5F5F5` | Subtle grid background |

### Typography
- **Primary Font:** Space Grotesk (Google Fonts)
- **Headings:** 700-900 weight, UPPERCASE, tight tracking
- **Body:** 400-500 weight, normal case

### Border & Shadow System
- Border width: 4px solid
- Border color: Always black (#000000)
- Shadow: `8px 8px 0px 0px #000`
- Hover: `4px 4px 0px 0px #000` with translate(-2px, -2px)

## 🚀 Tech Stack

### Frontend
- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS with custom config
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod validation
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js + Express
- **Database:** MongoDB with Mongoose ODM
- **Email:** Nodemailer
- **Security:** Helmet, CORS, Rate Limiting

## 📁 Project Structure

```
portfolio/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   └── components/
│       ├── sections/
│       │   ├── Header.tsx
│       │   ├── Hero.tsx
│       │   ├── About.tsx
│       │   ├── Projects.tsx
│       │   ├── Contact.tsx
│       │   ├── Footer.tsx
│       │   └── index.ts
│       └── ui/
│           ├── BrutalistButton.tsx
│           ├── BrutalistInput.tsx
│           ├── BrutalistTextarea.tsx
│           ├── SkillBox.tsx
│           ├── ProjectCard.tsx
│           ├── SectionTitle.tsx
│           └── index.ts
├── server/
│   ├── src/
│   │   ├── models/
│   │   │   ├── Contact.ts
│   │   │   └── Project.ts
│   │   ├── routes/
│   │   │   ├── contact.ts
│   │   │   └── projects.ts
│   │   ├── utils/
│   │   │   └── email.ts
│   │   └── index.ts
│   ├── package.json
│   └── tsconfig.json
├── package.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## 🛠️ Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- MongoDB (local or Atlas)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/dhruvjain/portfolio.git
   cd portfolio
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

4. **Set up environment variables**
   
   Create `.env.local` in the root:
   ```env
   BACKEND_URL=http://localhost:5000
   ```
   
   Create `.env` in the server folder (copy from `.env.example`):
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/portfolio
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   EMAIL_FROM=noreply@dhruvjain.dev
   EMAIL_TO=hello@dhruvjain.dev
   FRONTEND_URL=http://localhost:3000
   ```

### Running the Application

**Development Mode:**

```bash
# Terminal 1: Start frontend
npm run dev

# Terminal 2: Start backend
cd server
npm run dev
```

**Production Build:**

```bash
# Build frontend
npm run build
npm start

# Build backend
cd server
npm run build
npm start
```

The frontend will be available at `http://localhost:3000`
The backend API will be available at `http://localhost:5000`

## 📡 API Endpoints

### Contact
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/contact` | Submit contact form |
| GET | `/api/contact` | Get all messages (admin) |

### Projects
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/projects` | Get all projects |
| GET | `/api/projects/featured` | Get featured projects |
| GET | `/api/projects/:slug` | Get single project |
| POST | `/api/projects/seed` | Seed database |

## 🎯 Features

- ✅ Responsive Neo-Brutalism design
- ✅ Smooth animations with Framer Motion
- ✅ Contact form with validation
- ✅ Email notifications
- ✅ MongoDB integration
- ✅ Rate limiting & security headers
- ✅ SEO optimized
- ✅ Accessible (ARIA labels, keyboard navigation)
- ✅ Performance optimized (lazy loading, code splitting)

## 🎨 Customization

### Updating Personal Info
Edit the following files:
- `src/components/sections/Hero.tsx` - Name & tagline
- `src/components/sections/About.tsx` - Bio & skills
- `src/components/sections/Header.tsx` - Social links
- `src/app/layout.tsx` - Meta information

### Adding Projects
Update the `projects` array in `src/components/sections/Projects.tsx` or seed the database:
```bash
curl -X POST http://localhost:5000/api/projects/seed
```

### Changing Colors
Modify `tailwind.config.ts`:
```typescript
colors: {
  'neo-cyan': '#YOUR_COLOR',
  'neo-yellow': '#YOUR_COLOR',
  'neo-pink': '#YOUR_COLOR',
}
```

## 📄 License

MIT License - feel free to use this for your own portfolio!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Built with 💜 and lots of `<code/>`**
=======
# Portfolio
>>>>>>> dc66bf2c2c721f30e758da85f1396f1f424c4c7d
