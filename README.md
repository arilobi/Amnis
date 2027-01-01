# AMNIS

### A cinematic movie discovery experience.

Amnis is a movie discovery and personal collection platform designed for people who enjoy exploring films, organizing their watchlists and sharing their thoughts on what they watch.

Built as a personal product development project, Amnis explores the intersection of visual design, user experience and frontend development.

**Project Status:** In Development

**Live Demo:** [View Amnis][(https://amnis-app.netlify.app/))

---

## Overview

Amnis aims to provide a centralized space where users can discover movies, keep track of films they want to watch, document their viewing experiences and interact with other movie enthusiasts.

The platform features a cinematic dark interface, a purple-inspired visual identity and an experience designed around intuitive navigation and visual storytelling.

The project is being developed from the ground up, covering interface design, frontend implementation, database integration and deployment.

## Features

### Currently Implemented

- **Cinematic Landing Page:** An introductory experience with a visually driven interface.
- **Movie Discovery:** Browse movie collections organised by genre.
- **Movie Details:** Dedicated movie pages with information, reviews and recommendations.
- **User Authentication:** Supabase-powered authentication.
- **User Profiles:** Personal profile pages displaying user information and activity.
- **Profile Editing:** Update display names, usernames, profile pictures and cover images.
- **Image Storage:** Profile images and cover images stored using Supabase Storage.
- **Responsive Interface:** Layouts designed to accommodate different screen sizes.

### In Development / Planned

- Google authentication
- Search for movies and other users.
- Follow and unfollow other users.
- Personalized watchlists and viewing statuses.
- User-created movie collections.
- Expanded movie reviews and social interactions.
- Integration with an external movie database API.

*Some movie content and interface sections currently use mock data while the platform's functionality is being developed.*

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| JavaScript | Application logic |
| Vite | Development server and build tooling |
| Tailwind CSS | Styling and responsive layouts |
| Motion | UI animations and transitions |
| React Router | Client-side navigation |
| Supabase | Authentication, database and storage |
| Git & GitHub | Version control |
| Netlify | Deployment and hosting |

## Getting Started

To run Amnis locally, follow the instructions below.

### Prerequisites

- Node.js
- npm
- Git
- A Supabase project

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd amnis
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

Add your Supabase project credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_key
```

Replace the placeholder values with your own Supabase project credentials.

**Important:** Never commit your `.env.local` file or expose private service-role or secret keys.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to view the application.

### 6. Create a production build

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

The application follows a component-based React structure.

```text
amnis/
├── public/
├── src/
│   ├── components/
│   │   ├── profile/
│   │   └── ...
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   │   └── supabase.js
│   ├── pages/
│   ├── App.jsx
│   └── main.jsx
├── .env.local
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

## Design Direction

Amnis follows a cinematic visual direction, using a dark interface with purple tones, contrasting typography and movie-focused imagery.

The visual identity is intended to make movie exploration feel immersive while maintaining a clear and accessible user experience.

## Development Roadmap

- [x] Initial interface and visual direction
- [x] Landing page
- [x] Movie browsing interface
- [x] Movie detail pages
- [x] Supabase project integration
- [x] User authentication
- [x] User profile creation
- [x] Profile editing and image uploads
- [ ] User profile search
- [ ] Follow and unfollow functionality
- [ ] Complete watchlist integration
- [ ] Complete review integration
- [ ] External movie database integration
- [ ] Further UI and UX refinements

## Project Background

Amnis is a self-initiated project developed to explore the process of taking a digital product from concept and interface design to frontend development and deployment.

It provides an opportunity to apply visual design principles to a functional web application while developing practical skills in React, JavaScript, Supabase, and version control.

The project is actively being developed, and its features and functionality will continue to evolve.

---

**AMNIS**  
*Discover. Collect. Remember.*
