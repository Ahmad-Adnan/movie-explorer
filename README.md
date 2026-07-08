# 🎬 Movie Explorer

A modern movie search web application built with **Node.js**, **Express.js**, **EJS**, and the **OMDb API**. Search for your favorite movies, explore detailed information, save favorites, and enjoy a clean, responsive user interface.

---

## 📖 Overview

Movie Explorer allows users to search for movies and instantly view detailed information including posters, IMDb ratings, plot summaries, cast, genres, release year, and more. The application follows the **MVC Architecture** and consumes data from the **OMDb API** using Axios.

---

## ✨ Features

* 🔍 Search movies by title
* 🎬 Detailed movie information
* 🖼️ High-quality movie posters
* ⭐ IMDb ratings
* 🎭 Genre badges
* 📅 Release year
* 🎥 Watch Trailer button
* ❤️ Favorite Movies (Local Storage)
* 🕒 Recent Searches
* 🎲 Random Movie feature
* 🌙 Dark / Light Mode
* ⏳ Loading spinner
* 📱 Responsive design
* ℹ️ About page
* 🚫 Custom 404 page
* ❌ Error handling for invalid searches

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript
* EJS

### Backend

* Node.js
* Express.js

### API & Libraries

* Axios
* OMDb API
* Dotenv

---

## 📂 Project Structure

```text
Movie-Explorer
│
├── config/
│   └── config.js
│
├── controllers/
│   └── movieController.js
│
├── routes/
│   └── movieRoutes.js
│
├── services/
│   └── omdbService.js
│
├── views/
│   ├── partials/
│   ├── index.ejs
│   ├── result.ejs
│   ├── about.ejs
│   ├── error.ejs
│   └── 404.ejs
│
├── public/
│   ├── css/
│   ├── js/
│   └── images/
│
├── .env
├── .gitignore
├── index.js
├── package.json
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/movie-explorer.git
```

### 2. Navigate to the project

```bash
cd Movie-Explorer
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a `.env` file

```env
API_KEY=YOUR_OMDB_API_KEY
```

### 5. Start the application

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

---

## 🌐 API Used

**OMDb API**

https://www.omdbapi.com/

---

## 📸 Screenshots

Add screenshots here after deployment.

* Home Page
* Search Results
* About Page
* 404 Page

---

## 🚀 Future Improvements

* User Authentication
* Watchlist with Database
* Search Autocomplete
* Trending Movies
* Pagination
* Movie Reviews
* Actor Profiles
* TV Show Support

---

## 👨‍💻 Developer

**Adnan Ahmad**

Built as an Express.js Capstone Project to demonstrate:

* Express.js
* MVC Architecture
* REST API Integration
* EJS Templating
* Responsive Frontend Development

---

## 📄 License

This project is created for educational and portfolio purposes.
