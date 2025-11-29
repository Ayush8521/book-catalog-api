# Book Catalog API 📚

A backend RESTful API developed for the **CODEXINTERN** Backend Development Internship (Slab 1, Project 2). This system manages a library's book catalog, allowing users to add, view, update, delete, and search for books.

## 🚀 Features

* **CRUD Operations:** Full Create, Read, Update, and Delete functionality for book records.
* **Search Functionality:** Filter books by **Title** or **Author**.
* **Data Management:** Handles book attributes including Title, Author, Genre, Publication Year, and Availability.
* **In-Memory Database:** Uses a local data structure for quick testing and deployment.

## 🛠️ Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Middleware:** Body-Parser

## 📂 Project Structure

## 📸 Project Testing Screenshots

Here is the evidence that the API endpoints are functioning correctly as per the requirements.

### 1. Create Book Endpoint (POST)
Successfully added a new book to the database.
![Create Book Test](./screenshots/create_test.png)

### 2. Search Functionality (GET)
Filtered books by Author as required.
![Search Test](./screenshots/search_test.png)

### 3. Delete Endpoint (DELETE)
Successfully removed a book from the catalog.
![Delete Test](./screenshots/delete_test.png)