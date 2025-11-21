# 🎮 GameHub - A Game Library

## 📘 Project Name
**GameHub - A Game Library**

---

## 🎯 Project Purpose
**GameHub** is an online gaming library where users can browse indie games, explore detailed information about each title, and install or download the ones they like.
**It is a modern, urban, and vibrant Single Page Application (SPA)** built with React Router and Firebase Authentication.
The main objective of this project is to create a responsive and interactive web application that provides users with a seamless experience for discovering games and managing their profiles.

---

## 🌐 Live URL
🔗 **Live Site:**   https://gamehub-a-gaming-library.web.app/

---

## 🚀 Key Features

### 🏠 Home Page
- Hero/Banner section with Nexus Arena Theme
- Popular Games section (sorted by rating)  
- Category filter (FPS / RPG / Racing / Strategy)  
- Newsletter subscription section  
- GameHub Community section  

### 🔐 Authentication
- Firebase Authentication (Email/Password + Google Login)  
- Password validation (uppercase, lowercase, 6+ characters)  
- Email verification system  
- Forgot password (redirect to gmail)  
- Update profile (Name & Photo URL)  
- Protected routes (only logged-in users can access Game Details page)  

### 📄 Other Pages
- Game Details page (dynamic route `/game-details/:id`)  
- Profile page (user info + update option)  
- 404 Not Found page  

### 🎨 UI & Design
- Vibrant, modern gaming vibe (dark + neon color scheme)  
- Responsive for mobile, tablet, and desktop  
- Animated hover effects using Tailwind transitions  
- Framer Motion for route/page transitions (optional)  
- Color palette: **Cyan (#00E5FF)** and **Magenta (#FF3CAC)**  
- Fonts: Normal Basic Fonts(I haven't update/add the fonts)

---

## 📦 NPM Packages Used

| Package Name | Purpose |
|---------------|----------|
| **react** | Core library for building UI |
| **react-dom** | DOM rendering for React |
| **react-router** | Routing & Protected Routes |
| **firebase** | Authentication & User Management |
| **axios** | Data fetching (custom hook) |
| **tailwindcss** | CSS utility framework for styling |
| **daisyUI** | Tailwind CSS components for awesome ready UI |
| **motion** | Animation & transitions (Applied Motion Animations in Homepage And Game Details Page) |
| **react-toastify** | Toast notifications for feedback |
| **react-icons** | Icons are for Looks |
| **react-Spinners** | For Loading Animations showcase |

## 📦 Dependency

```json
{
    "@tailwindcss/vite": "^4.1.17",
    "axios": "^1.13.2",
    "firebase": "^12.5.0",
    "framer-motion": "^12.23.24",
    "react": "^19.1.1",
    "react-dom": "^19.1.1",
    "react-icons": "^5.5.0",
    "react-router": "^7.9.5",
    "react-spinners": "^0.17.0",
    "react-toastify": "^11.0.5",
    "sweetalert2": "^11.26.3",
    "swiper": "^12.0.3",
    "tailwindcss": "^4.1.17"
}
```

## 📥 Installation & Setup

  # Clone the repository
git clone https://github.com/injamul007/GameHub-with-Authtentication-Assignment-09.git

# Navigate into the project directory
cd your-repo

# Install all required dependencies
npm install

# Start the development server
npm run dev
