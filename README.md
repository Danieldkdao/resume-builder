# [Resume Builder](https://resume.danieldkdao.com)

## Overview

Resume Builder is a full-stack application for creating, customizing, managing, and sharing professional resumes. It includes a guided editor, live preview, multiple templates, and browser-based PDF downloads.

## Features

- Create and manage multiple resumes
- Add personal information, summaries, work experience, education, projects, and skills
- Preview changes while editing
- Choose from four resume templates
- Customize resume accent colors
- Rename and delete saved resumes
- Make resumes public or private
- Share public resumes with a link
- Download resumes using the browser’s print-to-PDF feature
- Sign in with email/password or GitHub
- Protect authentication routes with Arcjet rate limiting, bot detection, and email validation

## Tech Stack

- Next.js 16, React 19, and TypeScript
- Tailwind CSS
- MongoDB with Mongoose
- Better Auth
- Arcjet
- React Hook Form and Zod
- NPM

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Danieldkdao/resume-builder.git
cd resume-builder
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the project root:

```text
# MongoDB
DATABASE_URL=

# Better Auth
BETTER_AUTH_URL=http://localhost:3000
BETTER_AUTH_SECRET=

# GitHub OAuth
GITHUB_CLIENT_ID=
GITHUB_CLIENT_SECRET=

# Arcjet
ARCJET_KEY=
```

`DATABASE_URL` should contain a valid MongoDB connection string.

For GitHub authentication, create an OAuth application and use this local callback URL:

```text
http://localhost:3000/api/auth/callback/github
```

### 3. Run the Application

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Available Scripts

```bash
npm run dev
```

Starts the development server.

```bash
npm run build
```

Creates a production build.

```bash
npm run start
```

Runs the production build.

```bash
npm run lint
```

Runs ESLint.

## How to Use

1. Create an account or sign in.
2. Open the dashboard and create a resume.
3. Complete each section in the resume editor.
4. Select a template and accent color.
5. Save your changes.
6. Make the resume public if you want to share it.
7. Use the download button to print or save it as a PDF.

## License

This project is licensed under the MIT License.
