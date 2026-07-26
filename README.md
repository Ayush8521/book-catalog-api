# 📚 Book Catalog API

A RESTful Book Catalog API built with **Node.js**, **Express.js**, and **MongoDB** that allows users to manage a collection of books. The API supports CRUD operations, validation, and follows RESTful design principles.

## 🚀 Features

- 📖 Add a new book
- 📚 Get all books
- 🔍 Get a single book by ID
- ✏️ Update book details
- ❌ Delete a book
- ✅ Input validation
- ⚡ RESTful API architecture
- 🌐 MongoDB database integration
- 🔒 Environment variable configuration using dotenv

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Environment Variables:** dotenv
- **Testing API:** Postman
- **Version Control:** Git & GitHub

---

## 📂 Project Structure

```
book-catalog-api/
│
├── controllers/
├── models/
├── routes/
├── middleware/
├── config/
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/Ayush8521/book-catalog-api.git
```

### 2. Navigate to the project

```bash
cd book-catalog-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a `.env` file

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

### 5. Run the server

```bash
npm start
```

or (for development)

```bash
npm run dev
```

Server will start at:

```
http://localhost:5000
```

---

# 📌 API Endpoints

## Base URL

```
http://localhost:5000/api/books
```

| Method | Endpoint | Description |
|----------|----------|-------------|
| POST | / | Add a new book |
| GET | / | Get all books |
| GET | /:id | Get a book by ID |
| PUT | /:id | Update a book |
| DELETE | /:id | Delete a book |

---

## 📥 Sample Request Body

```json
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "genre": "Self Help",
  "publishedYear": 2018
}
```

---

## 📤 Sample Response

```json
{
  "_id": "6884f7b1234567890abcdef",
  "title": "Atomic Habits",
  "author": "James Clear",
  "genre": "Self Help",
  "publishedYear": 2018,
  "createdAt": "2026-07-25T10:20:45.123Z",
  "updatedAt": "2026-07-25T10:20:45.123Z"
}
```

---

## 🧪 Testing

You can test the API using:

- Postman
- Thunder Client
- Insomnia

---

## 📸 Example API Flow

```
POST    /api/books        → Create Book
GET     /api/books        → Fetch All Books
GET     /api/books/:id    → Fetch Single Book
PUT     /api/books/:id    → Update Book
DELETE  /api/books/:id    → Delete Book
```

---

## 🚀 Future Improvements

- JWT Authentication
- User Authorization
- Search & Filtering
- Pagination
- Book Categories
- Image Upload
- Swagger API Documentation
- Unit Testing

---

## 👨‍💻 Author

**Ayush Tiwari**

- GitHub: https://github.com/Ayush8521
- LinkedIn: https://www.linkedin.com/in/ayush-tiwari

---

## ⭐ Support

If you found this project helpful, please consider giving it a ⭐ on GitHub!