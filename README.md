# Portfolio Website

A modern, fully responsive portfolio website built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- ✨ Smooth animations and transitions using Framer Motion
- 📱 Fully responsive design (mobile, tablet, desktop)
- 🎨 Professional, clean design with solid color scheme
- 🚀 Optimized performance with Next.js App Router
- 📝 Contact form with validation
- 📄 CV download functionality
- ♿ Accessibility features (reduced motion support)

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Add your images to the `public` folder:
   - `cv-image.jpg` or `cv-image.png` - Your CV/resume as an image file
   - `profile.jpg` - Your profile photo
   - `about.jpg` - About section image
   - `project1.jpg`, `project2.jpg`, `project3.jpg`, `project4.jpg` - Project images

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

### Update Personal Information

Edit the following components to add your information:

- **Hero.tsx**: Update name, title, and description
- **About.tsx**: Update about text and statistics
- **Skills.tsx**: Update skills list and proficiency levels
- **Projects.tsx**: Update project details
- **Contact.tsx**: Update contact form (currently uses a mock submission)
- **Footer.tsx**: Update social media links

### Color Scheme

The website uses a professional slate/navy color scheme. To change colors, update the color classes in components:
- `slate-900` - Primary dark color (buttons, headings)
- `slate-50` - Light background sections
- `slate-800` - Hover states and accents

### Animations

Animation variants are defined in `utils/animations.ts`. You can customize:
- Animation durations
- Easing functions
- Stagger delays
- Viewport triggers

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx       # Root layout
│   ├── page.tsx         # Home page
│   └── globals.css      # Global styles
├── components/
│   ├── Navbar.tsx       # Navigation with mobile menu
│   ├── Hero.tsx         # Hero section
│   ├── About.tsx        # About section
│   ├── Skills.tsx       # Skills section
│   ├── Projects.tsx     # Projects showcase
│   ├── Contact.tsx      # Contact form
│   ├── Footer.tsx       # Footer with social links
│   └── DownloadCVButton.tsx # CV download button
├── utils/
│   ├── animations.ts    # Animation variants
│   └── motionConfig.ts  # Motion configuration
└── public/              # Static assets
```

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Hook Form** - Form handling
- **React Intersection Observer** - Scroll animations
- **Lucide React** - Icon library

## Notes

- The contact form currently uses a mock submission. Integrate with your backend/email service.
- Replace placeholder images with your actual images.
- Update social media links in the Footer component.
- The CV download button expects `cv-image.jpg` or `cv-image.png` in the public folder.

## License

MIT
