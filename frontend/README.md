# Klickks Frontend Assignment

## 1. Project Overview
This project implements a simple **login and logout flow** using **React.js** for the frontend and **Node.js (Express)** for the backend, with **SQLite** as the database. Users can register, log in, stay logged in via session cookies, and log out.

## 2. Features
- User Registration (email & password)
- Login with sessions (cookie-based authentication)
- Stay logged in until logout
- Logout & clear session
- Protected Dashboard route accessible only to authenticated users
- SQLite database with password hashing (bcrypt)
- Prevent duplicate email registration
- Basic error handling and validation

---

## 3. Technologies Used
- **React.js** – Frontend library for building UI
- **React Router v6** – Client-side routing
- **Axios** – HTTP requests to backend

---

## 4. Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/srinivas9548/Klickks-Frontend-Assignment.git
   cd Klickks-Frontend-Assignment
   ```

2. Install dependencies::
   ```bash
   npm install
   ```

3. Start Server:
   ```bash
   npm start
   ```