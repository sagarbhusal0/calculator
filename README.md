# 🧮 Scientific Calculator

A beautiful, modern scientific calculator built with Next.js, featuring a sleek Vercel-inspired design, smooth animations, and full light/dark mode support.

![Calculator Preview](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### 🎯 Core Functionality
- **Basic Operations**: Addition, subtraction, multiplication, division
- **Scientific Functions**: 
  - Trigonometry: sin, cos, tan
  - Hyperbolic: sinh, cosh, tanh
  - Logarithms: log (base 10), ln (natural log)
  - Powers: x², x³, √x, eˣ, 1/x
  - Other: Factorial (!), Absolute value (|x|)
- **Constants**: π (pi), e (Euler's number)
- **Memory Functions**: MC, MR, M+, M-
- **Additional**: Percentage (%), Plus/minus (±), Decimal support

### 🎨 Design & UX
- **Vercel-Inspired Theme**: Clean, modern, minimal design
- **Light/Dark Mode**: Smooth theme toggle with persistent preference
- **Smooth Animations**: 
  - Button press effects with spring physics
  - Value change animations
  - Theme transition animations
  - Pulsing heart in footer ❤️
- **Responsive Design**: Optimized for mobile, tablet, and desktop
- **Touch-Friendly**: Minimum 44x44px touch targets

### ⌨️ Keyboard Support
- **Numbers**: 0-9
- **Operators**: +, -, *, /
- **Actions**: 
  - Enter/= for equals
  - Escape/C for clear
  - Backspace for delete
  - . for decimal

### ♿ Accessibility
- ARIA labels on all buttons
- Keyboard navigation support
- Focus indicators
- Reduced motion support
- High contrast ratios

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Run development server**
```bash
npm run dev
```

3. **Open in browser**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Fonts**: [Geist Sans & Geist Mono](https://vercel.com/font)

## 📁 Project Structure

```
calculater/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with theme provider
│   │   ├── page.tsx            # Main calculator page
│   │   └── globals.css         # Global styles and theme
│   ├── components/
│   │   ├── Button.tsx          # Animated button component
│   │   ├── Calculator.tsx      # Main calculator component
│   │   ├── Display.tsx         # Calculator display
│   │   ├── Footer.tsx          # Credit footer
│   │   └── ThemeToggle.tsx     # Theme switcher
│   ├── context/
│   │   └── ThemeContext.tsx    # Theme management
│   └── utils/
│       └── calculator.ts       # Calculator logic & math functions
├── public/
└── package.json
```

## 🎯 Usage Tips

1. **Quick Calculations**: Use keyboard for faster input
2. **Scientific Functions**: Click function buttons (sin, cos, log, etc.)
3. **Memory**: Use M+ to add to memory, MR to recall
4. **Theme Toggle**: Click sun/moon icon in top-right corner
5. **Clear**: Press C button or ESC key to reset

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import repository in [Vercel](https://vercel.com)
3. Deploy with one click!

Vercel will automatically detect Next.js and configure the build settings.

### Other Platforms
The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- AWS Amplify
- Self-hosted with Node.js

## 💝 Credits

**Made with ❤️ by [Sagar Bhusal](https://www.sagarb.com)**

---

**Enjoy calculating! 🧮✨**
