# Multi-Step Form UI (Frontend Mentor Form Interface)

**Live Demo:** [https://omarahmed321.github.io/reactPage/](https://omarahmed321.github.io/reactPage/)

A responsive **multi-step registration form interface** modeled after the Frontend Mentor design challenge, built with **React**, **Tailwind CSS**, and **Vite**. The project focuses on clean form layout composition, step progression sidebars, and custom input styling.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)

## Table of Contents

- [About](#about)
- [Data Storage and Architecture](#data-storage-and-architecture)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Run Locally](#run-locally)
- [Project Structure](#project-structure)

## About

Multi-step forms require clear visual hierarchy and structured layout decomposition to keep user intake intuitive. This project was developed as a hands-on React exercise to practice component structure and Tailwind CSS styling on complex user interfaces. It recreates the initial personal information stage alongside a progress sidebar.

## Data Storage and Architecture

The project is a presentational frontend application operating directly in the browser. Form fields and layout states are held within client-side React components without backend database persistence.

## Features

- **Progress Navigation Sidebar**: Displays current and upcoming form stages with dedicated numeric indicators.
- **Personal Information Form**: Renders structured input fields for full name, email address, and phone number.
- **Reusable Input Components**: Encapsulates form inputs into clean, reusable React components.
- **Tailwind CSS Layout**: Utilizes utility classes for exact card positioning, background image binding, and typography hierarchy.
- **Vite Build System**: Configured with Vite for fast hot module replacement and production asset compilation.

## Tech Stack

- [React](https://react.dev/) - UI Component Architecture
- [Tailwind CSS](https://tailwindcss.com/) - Utility-First Styling
- [Vite](https://vite.dev/) - Development Server and Bundler
- [JavaScript (ES6+)](https://developer.mozilla.org/en-US/docs/Web/JavaScript) - Component Logic
- [GitHub Pages](https://pages.github.com/) - Static Web Hosting

## Run Locally

### Prerequisites

Ensure you have Node.js installed on your computer.

### Installation and Execution

1. Clone the repository:
```bash
git clone https://github.com/omarahmed321/reactPage.git
```

2. Navigate to the project directory:
```bash
cd reactPage
```

3. Install dependencies:
```bash
npm install
```

4. Start the local development server:
```bash
npm run dev
```

5. Open http://localhost:5173 in your browser.

## Project Structure

```text
reactPage/
├── src/
│   ├── assets/                # Background illustrations and graphics
│   ├── components/
│   │   ├── Input.jsx          # Reusable form field component
│   │   ├── LeftSide.jsx       # Step navigation sidebar
│   │   ├── RightSide.jsx      # Form inputs container
│   │   └── TextInsidepurplediv.jsx # Step indicator labels
│   ├── App.jsx                # Primary view layout
│   ├── index.css              # Global styles and Tailwind directives
│   └── main.jsx               # Application entrypoint
├── index.html                 # HTML document shell
├── package.json               # Dependencies and scripts
└── vite.config.js             # Vite build configuration
```
