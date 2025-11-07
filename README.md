# 🗂️ Task Tracker App

A simple and efficient **Task Tracker** app built with **Node.js**, **Express.js** and **PostgreSQL**. It helps organize your daily tasks, stay positive, and manage priority tasks easily.

_ _ _

## 🚀 Features 

- Add, View, and delete tasks
- Persistent storage using PostgreSQL
- RESTful API built with Express
- Ready for frontend integration
- Simple structure - easy to understand and extend

_ _ _

## 🪵 Tech Stack

| Technology | Purpose |
| - - - - - - - - - - | - - - - - - - - - -|
| **Node.js** | Runtime Environment |
| **Express.js** | Backend framework |
| **PostgreSQL** | Database |
| **dotenv** | Environment configuration |
| **pg** | PostgreSQL client for Node |

_ _ _

## ⚙️ Setup Instructions 

Follow these steps to run the app locally

### 1️⃣ Clone the repository:
git clone https://github.com/<your-username>/task_tracker_app.git
cd task_tracker_app

### 2️⃣ Install dependencies:
npm install

### 3️⃣ Configure environment variables:
DB_USER = your_username
DB_HOST = localhost
DB_NAME = your_database_name
DB_PASSWORD = your_password
DB_PORT = 5432
PORT = 5050

### 4️⃣ Start the server:
npm run dev 

## 📦 API Endpoints
Method	Endpoint	Description
GET	/api/tasks	Fetch all tasks
POST	/api/tasks	Add a new task
DELETE	/api/tasks/:id	Delete a task by ID
GET	/db-test	Test database connection

## 🧠 Future Enhancements 
1. ✅ Add task update (edit) feature 
2. 🗓️ Add due dates and reminders 
3. 🎨 Build a creative UI using Vanilla JS and GSAP
4. 🔑 User authentication (JWT)

## 👩‍💻 Author
Ayesha Siddiqua 
📚 Self-taught full-stack developer passionate about building problem-solving, beautiful and functional projects.
