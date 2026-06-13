# 🎵 Moody Player — AI-Powered Mood-Based Music Recommendation System

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

> An AI-powered web application that detects your mood through facial expressions and recommends music that matches how you feel — in real time.

---

## 📌 Table of Contents

- [About the Project](#about-the-project)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [Folder Structure](#folder-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Running the Project](#running-the-project)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [License](#license)

---

## 🧠 About the Project

Moody Player uses your device camera to detect your facial expressions in real time using **FaceAPI.js**. Based on the detected emotion — Happy, Sad, Neutral, Angry, or Surprised — the app fetches relevant songs from a MongoDB database and plays them through a built-in music player.

No mood selection needed. Just open the app and let it feel you.

---

## 🛠 Tech Stack

| Layer      | Technology                              |
|------------|------------------------------------------|
| Frontend   | React.js, JavaScript (ES6+), Tailwind CSS |
| Backend    | Node.js, Express.js                      |
| Database   | MongoDB                                  |
| AI / ML    | FaceAPI.js (TensorFlow.js based)         |
| API Tools  | Postman (for testing & data seeding)     |
| Deployment | Vercel (Frontend), Render (Backend)      |

---

## ✨ Features

- 🎭 Real-time facial expression detection via webcam (5 emotions)
- 🎵 Mood-matched song recommendations from MongoDB
- ▶️ Full music player — play/pause, next/prev, volume control
- 📋 Dynamic playlists filtered by detected mood
- 📱 Fully responsive — works on mobile, tablet, desktop
- 🔒 All AI inference runs client-side — no image data sent to server

---

## 📁 Folder Structure

```
Moody-Player/
├── frontend/          # React.js app
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── assets/
│   │   └── App.js
│   ├── package.json
│   └── tailwind.config.js
│
├── backend/           # Node.js + Express API
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── .env.example
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or above)
- [MongoDB](https://www.mongodb.com/) (local or Atlas cloud)
- [Git](https://git-scm.com/)

### Clone the Repository

```bash
git clone https://github.com/TahzeebKhan/Moody-Player.git
cd Moody-Player
```

---

## 🔐 Environment Variables

Inside the `backend/` folder, create a `.env` file:

```bash
cp .env.example .env
```

Then fill in your values:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
```

---

## ▶️ Running the Project

### 1. Start the Backend

```bash
cd backend
npm install
npm start
```

Backend will run at: `http://localhost:5000`

### 2. Start the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm start
```

Frontend will run at: `http://localhost:3000`

> Make sure both frontend and backend are running simultaneously.

---

## 📡 API Endpoints

| Method | Endpoint              | Description                        |
|--------|-----------------------|------------------------------------|
| GET    | /api/songs?mood=happy | Fetch songs by mood                |
| POST   | /api/songs/add        | Add a new song to the database     |
| GET    | /api/songs            | Fetch all songs                    |

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 🙋‍♂️ Author

**Mohd. Tahzeeb Khan**
- GitHub: [@TahzeebKhan](https://github.com/TahzeebKhan)
- LinkedIn: [linkedin.com/in/tahzeebkhan](https://linkedin.com/in/tahzeebkhan)
- Email: mohdtahzeebkhan2204@gmail.com
