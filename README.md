# To-Do App Backend

A minimal REST API backend built with Node.js, Express and MongoDB.  
This service provides task management endpoints for creating, reading, updating and deleting to-do items.

---

## ✨ Features  
- Create new tasks (to-do items)  
- Read all tasks  
- Update tasks (mark as completed)  
- Delete tasks  
- Uses MongoDB via Mongoose for data storage  
- Simplified file structure for quick setup  

---

## 🛠 Tech Stack  
- **Node.js** (runtime)  
- **Express.js** (web framework)  
- **MongoDB** with **Mongoose** (database + ODM)  
- **body-parser** (request body parsing)  
- **dotenv** (environment variable support)  

---

## 📁 Project Structure  
index.js → Main server file
routes.js → API route definitions
models.js → Mongoose model for Task
package.json → Project metadata & dependencies
.env → Environment configuration
node_modules/ → Installed modules


---

## 🚀 Setup & Run  
### 1. Install dependencies  
`bash
npm install

### 2. Set up environment variables

Create a .env file at project root:

MONGO_URI=your_mongodb_connection_string
PORT=3000

### 3. Run the application

Development mode (with auto-reload if you use nodemon):

npm run dev

Production mode:

npm start

Access the service at http://localhost:3000/ (or the port you set).

---

## 📡 API Endpoints

Base path: /api/todos

GET /get
Retrieves all tasks.

POST /create
Creates a new task.
Body example:

{
  "title": "Buy groceries"
}


PATCH /update/:id
Updates a task by ID. The original version marks completed = true. Example body:

{
  "completed": true
}


DELETE /delete/:id
Removes a task by its ID.

---


## 📄 Task Model
{
  title: String,
  completed: Boolean,
  createdAt: Date
}


title: the task title (required)

completed: status (default: false)

createdAt: timestamp when created

---


## 🔮 Future Improvements

Add task descriptions, due dates, priorities

Add user authentication (so each user manages their own tasks)

Add pagination and filtering for large datasets

Add tests (unit/integration)

Consider Docker setup or cloud deployment

---
