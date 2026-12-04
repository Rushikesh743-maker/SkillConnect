# SkillConnect — Discover Skills. Explore Careers. Build Your Future.

SkillConnect is a student-focused career guidance and skill development platform designed to help students discover their interests, explore career opportunities, develop in-demand skills, and prepare for their professional journey.

From exploring career paths to building resumes and following structured learning roadmaps, SkillConnect brings essential career-development tools together in one platform.

## ✨ Key Features

### 🎯 Career Path Explorer
- Explore career opportunities across **Science, Commerce, and Arts** streams.
- Discover different career paths and their related information.
- Explore colleges using state and city-based filters.
- Make more informed decisions about future academic and career directions.

### 💡 Skill Hub
- Discover skills across multiple categories:
  - Technical Skills
  - Creative Skills
  - Business Skills
  - Soft Skills
  - AI & Future Technologies
- Explore skill descriptions and learning paths.
- Identify areas for personal and professional development.

### 🤖 AI Learning Hub
A collection of AI-assisted tools designed to support students throughout their learning journey.

- **SkillBuddy AI:** An assistant for learning and career-related questions.
- **Concept Explainer:** Get help understanding difficult concepts.
- **Resume Reviewer:** Receive AI-assisted feedback on resume content.
- **Learning Planner:** Get support in organizing learning goals.
- **Skill Comparison:** Explore differences between skills and understand their relevance.

*AI-assisted functionality depends on the availability and configuration of the required API services.*

### 📄 Resume Builder
- Create resumes using a structured form.
- Track resume completeness with a rule-based strength indicator.
- Generate and export resumes as PDF files.
- Review resume content using the AI Resume Reviewer.

### 🗺️ Learning Roadmaps
- Follow curated learning paths.
- Explore lessons through structured steps.
- Track learning progress as you move through a roadmap.
- Retain roadmap progress locally in the browser.

### 📊 Student Dashboard
A centralized space for managing student learning activity.

- Student profile information.
- Saved resumes.
- Skill test records.
- Learning progress.
- Saved learning videos.

Supabase is used for supported student data and account-related functionality.

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 18, TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS, shadcn/ui |
| UI Components | Radix UI |
| Data Fetching | TanStack React Query |
| Backend Services | Supabase |
| AI Integration | Groq API |
| PDF Generation | jsPDF |
| Icons | Lucide React |

## 🏗️ Application Overview

```text
SkillConnect
│
├── Career Path Explorer
│   ├── Science
│   ├── Commerce
│   ├── Arts
│   └── College Discovery
│
├── Skill Hub
│   ├── Technical Skills
│   ├── Creative Skills
│   ├── Business Skills
│   ├── Soft Skills
│   └── AI & Future Skills
│
├── AI Learning Hub
│   ├── SkillBuddy AI
│   ├── Concept Explainer
│   ├── Resume Reviewer
│   ├── Learning Planner
│   └── Skill Comparison
│
├── Resume Builder
│   ├── Resume Creation
│   ├── Strength Indicator
│   └── PDF Export
│
├── Learning Roadmaps
│   └── Lesson Progress
│
└── Student Dashboard
    ├── Profiles
    ├── Resumes
    ├── Skill Tests
    ├── Learning Progress
    └── Saved Videos
```

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- A Supabase project
- Required API configuration for AI-powered features

### 1. Clone the repository

```bash
git clone https://github.com/Rushikesh743-maker/SkillConnect.git
```

### 2. Navigate to the project

```bash
cd SkillConnect
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root and configure the environment variables required by your local setup.

Example:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Configure any additional AI service credentials according to the project's implementation. Never commit private API keys or service-role credentials. For production, route privileged API requests through a secure backend or Supabase Edge Function rather than exposing secrets in browser code.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access SkillConnect.

### 6. Create a production build

```bash
npm run build
```

---

## 🔐 Data & Integration Notes

- Supabase provides supported authentication and student-data functionality.
- Learning roadmap progress is stored locally in the browser.
- Resume strength is based on a rule-based completeness indicator.
- AI-powered tools require their respective API integrations to be configured.
- Career and skill information is based on curated platform content.

## 🎯 Project Goals

SkillConnect aims to make career exploration and skill development more accessible by bringing together:

- Career discovery and academic guidance.
- Structured skill exploration.
- AI-assisted learning tools.
- Resume creation and improvement.
- Guided learning roadmaps.
- A centralized student dashboard.

The goal is to help students move from **discovering their interests to actively building their skills and career profiles.**

## 🔮 Future Scope

Potential directions for further development include:

- Personalized career recommendations.
- More comprehensive skill assessments.
- Expanded learning resources and roadmaps.
- Improved AI-assisted career guidance.
- Stronger integration between student progress and career planning.
- Cloud synchronization of learning progress.

## 👨‍💻 Author

**Rushikesh Ashruba Narke**

- GitHub: [Rushikesh743-maker](https://github.com/Rushikesh743-maker)
- LinkedIn: [Rushikesh Narke](https://linkedin.com/in/rushikesh-narke-2404bb32a/)

## 📌 Project Links

- **Repository:** [SkillConnect on GitHub](https://github.com/Rushikesh743-maker/SkillConnect)
- **Live Application:** [skillconnect-gules.vercel.app](https://skillconnect-gules.vercel.app/)

---

<p align="center">
  <strong>Discover your strengths. Develop your skills. Shape your future.</strong>
  <br/>
  Built with ❤️ for learners and future professionals.
</p>
