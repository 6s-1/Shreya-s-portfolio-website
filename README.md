# Portfolio Website

This is a personal portfolio website showcasing my projects, skills, and achievements. The site is designed to reflect my personality and expertise as a developer, utilizing modern web development tools and techniques to create an engaging user experience.

## Features
- **Custom SVGs**: Handcrafted SVGs for unique visuals and animations.
- **JavaScript**: Interactive and dynamic elements to enhance user experience.
- **React**: Modular and reusable components for efficient UI development.
- **Vite**: Lightning-fast build tool for optimized development and deployment.
- **GitHub Actions**: Automated workflows for building, testing, and deploying the application.

## Technologies Used
- **React**: For building the user interface.
- **JavaScript**: For adding interactivity.
- **Vite**: For development and production builds.
- **GitHub Actions**: For continuous integration and deployment (CI/CD).

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
1. Clone the repository to your local machine:
   ```bash
   git clone https://github.com/your-username/your-portfolio.git
   ```

2. Navigate to the project directory:
   ```bash
   cd your-portfolio
   ```

3. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   ```

### Running the Development Server
To start the development server, run:
```bash
npm run dev
# or
yarn dev
```
This will start the application on a local development server, usually available at `http://localhost:3000/`.

### Building for Production
To build the application for production, run:
```bash
npm run build
# or
yarn build
```
The production-ready files will be generated in the `dist` folder.

### Deploying
This project is configured with **GitHub Actions** for automated deployment.

### Contact Form
The contact form uses a hosted form endpoint so the site can stay on GitHub Pages.

1. Create a form with a service like Formspree.
2. Add a local `.env` file with:
   ```bash
   VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your-form-id
   ```
3. Restart the dev server after adding the env file.

You can keep a copy of the variable name in `.env.example` and leave the real endpoint out of git.
## Folder Structure
```
.
├── src
│   ├── components   # React components
│   ├── assets       # Custom SVGs and other static assets
│   ├── styles       # CSS or styled components
│   └── App.jsx      # Main React app file
├── public           # Static files
├── .github          # GitHub Actions workflows
└── vite.config.js   # Vite configuration file
```

## License
Copyright (c) 2026 Shreya Saxena. All rights reserved.

---

Feel free to explore the portfolio and get in touch if you'd like to collaborate!

