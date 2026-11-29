# SkillCampus - Peer-to-Peer College Skill Exchange Platform

> **"Teach what you know, learn what you don't."**

**SkillCampus** is a web-based collaborative learning platform designed specifically for college and university students to exchange practical skills 1-on-1 without paying for courses or hiring tutors.

---

## 🌟 Table of Contents
1. [What is SkillCampus?](#1-what-is-skillcampus)
2. [What Problem Does It Solve?](#2-what-problem-does-it-solve)
3. [How Does It Work?](#3-how-does-it-work)
4. [Main Modules of SkillCampus](#4-main-modules-of-skillcampus)
5. [Technology Stack](#5-technology-stack)
6. [Real-World Example (Direct & Multi-Way Matching)](#6-real-world-example)
7. [How to Explain It to Your Project Guide (Viva Pitch)](#7-how-to-explain-it-to-your-project-guide)
8. [How to Run the Frontend](#8-how-to-run-the-frontend)

---

## 1. What is SkillCampus?
SkillCampus is a peer-to-peer web application where college students can teach the skills they know and learn new skills from other students in mutual exchange.

**Concrete Example:**
* **Aysha** knows Python programming.
* Another student knows graphic designing and UI/UX.
* Aysha wants to learn graphic designing.
* The other student wants to learn Python.
* Instead of paying thousands of rupees for courses or hiring tutors, they exchange their knowledge directly through SkillCampus.

---

## 2. What Problem Does It Solve?
Many college students have diverse talents and technical skills, but:
1. **Discovery Barrier:** They don't know which peers on or off campus have the skills they want.
2. **Mentorship Gap:** They struggle to find accessible people to learn from 1-on-1.
3. **Financial Barrier:** They cannot always afford paid bootcamps and subscription courses.
4. **Lack of Teaching Opportunities:** Students rarely get opportunities to share their knowledge and solidify their expertise.

SkillCampus bridges this divide by connecting students through a complementary peer exchange system.

---

## 3. How Does It Work?
The platform follows an 8-step workflow:
1. **Register:** Students create an account using college credentials.
2. **Create Profile:** Add name, college, department, year, bio, and avatar.
3. **Add Skills:** Specify skills they can teach (with proficiency levels) and skills they want to learn (with target goals).
4. **Find Matches:** The platform calculates compatibility based on mutual teaching and learning preferences.
5. **Send Requests:** Students send tailored skill exchange requests with proposed schedules.
6. **Accept Requests:** Receiving students accept, decline, or counter-propose the exchange.
7. **Schedule Sessions:** Students arrange learning sessions with calendar integration and a virtual room link.
8. **Give Feedback:** Students rate each other (1 to 5 stars) and write verified reviews to build campus credibility.

---

## 4. Main Modules of SkillCampus

| Module | Purpose | Status in Frontend |
| :--- | :--- | :--- |
| **Authentication** | Registration, login, and JWT-based session simulation | ✅ Complete |
| **Student Profile** | Personal bio, college details, rating, badges, and stats | ✅ Complete |
| **Skill Management** | Add/edit/remove skills to teach and skills to learn | ✅ Complete |
| **Skill Search & Discover** | Filter students by keywords, categories, and colleges | ✅ Complete |
| **Smart Matching Engine** | 1-to-1 direct matches + 3-way triangular cycle detection | ✅ Complete |
| **Swap Requests** | Review incoming and outgoing proposals with accept/reject | ✅ Complete |
| **Session Management** | Schedule dates/times, calendar list, and virtual room simulator | ✅ Complete |
| **Reviews & Ratings** | Star ratings, feedback testimonials, and reputation badges | ✅ Complete |
| **Project Guide Viva Mode** | Interactive presentation tab explaining architecture for viva | ✅ Complete |

---

## 5. Technology Stack
* **Frontend:** React 18, Tailwind CSS, JavaScript (ES6+), HTML5, Glassmorphism UI
* **Backend Runtime (Target):** Node.js
* **Backend Framework (Target):** Express.js
* **Database (Target):** MySQL
* **Authentication:** JWT (JSON Web Tokens)

> **Important Note:** This project does **NOT** require AI. Its core innovation is the skill-exchange matching and cyclic trade resolution system.

---

## 6. Real-World Example
Imagine three students:
* **Student A (Aysha):** Knows Python and wants to learn UI/UX & Figma.
* **Student B (Rahul):** Knows UI/UX & Figma and wants to learn Java.
* **Student C (Priya):** Knows Java and wants to learn Python.

SkillCampus provides both:
1. **Direct 1-on-1 Matching:** When Student A and Student B have reciprocal needs.
2. **Triangular Cycle Resolution:** When three or more students form a closed loop (`A ➔ C ➔ B ➔ A`), enabling everyone to learn without monetary transaction!

---

## 7. How to Explain It to Your Project Guide

> *"SkillCampus is a peer-to-peer skill exchange platform designed specifically for college students. The main objective is to create a collaborative learning environment where students can teach skills they already know and learn new skills from their peers. The platform provides student profiles, skill discovery, smart complementary matching, exchange requests, session scheduling, and verified peer feedback. It encourages active knowledge sharing, reduces dependency on expensive paid learning resources, and helps students develop practical, industry-relevant skills."*

---

## 8. How to Run the Frontend

### 🚀 Option 1: Instant 1-Click Launch (Recommended - Zero Dependencies!)
Simply double-click:
* **`run.bat`** (on Windows)
* OR open **`index.html`** directly in Google Chrome, Microsoft Edge, or any modern web browser.

Everything works out of the box with offline/online fallback and complete state persistence in `localStorage`!

### 🐍 Option 2: Using Python Local Server
If Python is installed on your machine:
```bash
python start_server.py
```
This automatically starts an HTTP server at `http://localhost:3000` and launches your default browser.

### ⚛️ Option 3: Standard Node / Vite Dev Server (If Node.js is installed)
```bash
# 1. Install dependencies
npm install

# 2. Start Vite development server
npm run dev
```

---

## 📂 Project Directory Structure
```
skillcampus-frontend/
├── index.html              # Standalone, complete interactive React application
├── run.bat                 # 1-click Windows launcher
├── start_server.py         # Lightweight Python web server
├── package.json            # Standard npm project config
├── vite.config.js          # Vite build configuration
├── README.md               # Project guide and documentation
└── src/
    ├── main.jsx            # React root mount
    ├── App.jsx             # Main modular React component
    ├── index.css           # Tailwind & theme styles
    └── data/
        └── mockData.js     # Seed data for students, skills, swaps, sessions, reviews
```

## Demo Login and Registration
Open index.html for the standalone experience or run npm install and npm run dev for the React preview. Select Sign Up, enter a name, college, email and a demo password (6+ characters), then sign in. Use Logout to return to the login page. This is a browser-storage demonstration, NOT secure production authentication; do not use real passwords. The standalone HTML is the feature-rich demo; the Vite React preview remains a simplified shell.
