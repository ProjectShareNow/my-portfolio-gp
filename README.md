# Gokul Pavithran — Personal Portfolio

Modern dark-themed personal portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

## Features

- **Hero Section**: Introduction, primary CTAs, social links (GitHub & LinkedIn), and floating portrait with blue-purple glow.
- **About Me**: Academic background, technical focus, and problem-solving approach.
- **Skills**: Categorized technical skills without arbitrary proficiency percentages.
- **Projects**: Featured showcase for **BorrowNow** and **Fuel & Fix Assist** with interactive case-study modals.
- **Education**: Vertical timeline covering MCA (College of Engineering Thalassery), B.Sc. Computer Science (Mahatma Gandhi College, Iritty), Higher Secondary (GHSS Kuthuparamba), and SSLC (KHSS).
- **Certifications & Achievements**: Verified IBM Coursera certificates and academic rank achievements from resume.
- **Resume**: Inline PDF preview modal and direct PDF download (`/resume/Gokul_Pavithran_Resume.pdf`).
- **Contact**: Clickable email (`mailto:`), copy-to-clipboard, social links, and a validated frontend contact form with `mailto:` draft generation.

## Project Structure

```text
portfolio/
├── public/
│   ├── images/gokul-profile.jpg
│   └── resume/Gokul_Pavithran_Resume.pdf
├── src/
│   ├── components/
│   ├── data/portfolioData.js
│   ├── sections/
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
└── package.json
```

## Running Locally

```bash
npm install
npm run dev
```

## Making the Contact Form Send Emails Automatically

The contact form currently validates inputs on the client and prepares a `mailto:` draft because no backend email service is connected. To send emails directly from the browser:

1. Create a form endpoint on **Formspree**, **Web3Forms**, or **EmailJS**.
2. Replace `handleSubmit` in `src/sections/ContactSection.jsx` with a `fetch(...)` POST request to your endpoint (or EmailJS SDK call).
3. Handle loading, success, and error states from the API response.
