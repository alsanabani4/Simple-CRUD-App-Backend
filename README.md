# Simple CRUD App Backend

This project is a simple and minimalist backend that demonstrates how to build a CRUD (Create, Read, Update, Delete) application using Node.js, Express, and Mongoose. This project is intended as a learning resource for beginners to understand the fundamentals of building APIs with MongoDB databases.

## Technologies Used

-   **Node.js**: A JavaScript runtime environment.
-   **Express.js**: A web framework for building APIs.
-   **Mongoose**: A library for object modeling to simplify interaction with MongoDB.
-   **MongoDB Atlas**: A cloud-based database service (used for the connection).
-   **Nodemon**: A utility that automatically restarts the server when file changes are detected.

## Features

This API allows for managing "product" resources through the following operations:

-   **Create a new product**: Add new product data to the database.
-   **Read products**: Fetch a list of all products or a single product by its ID.
-   **Update a product**: Modify the data of an existing product.
-   **Delete a product**: Remove a product from the database.

## Getting Started

Follow these steps to get the project up and running on your machine:

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/alsanabani4/Simple-CRUD-App-Backend.git](https://github.com/alsanabani4/Simple-CRUD-App-Backend.git)
    cd Simple-CRUD-App-Backend
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Set up environment variables**
    -   Create a new file in the project's root directory named `.env`.
    -   Add the following environment variable and set it to your MongoDB Atlas connection string:
        ```env
        MONGO_URI=mongodb+srv://<username>:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority
        ```
    > **Note**: Make sure to replace `<username>`, `<password>`, and all other parts with your correct information.

4.  **Run the server**
    ```bash
    npm run dev
    ```
    The server will start on port `3000`.

## API Endpoints

You can use tools like Thunder Client or Postman to test the following endpoints:

| Method | Path | Description |
| :--- | :--- | :--- |
| `POST` | `/api/products` | Create a new product. |
| `GET` | `/api/products` | Get all products. |
| `GET` | `/api/products/:id` | Get a single product by ID. |
| `PUT` | `/api/products/:id` | Update a product by ID. |
| `DELETE` | `/api/products/:id` | Delete a product by ID. |

---

### How to Add This File to Your Repository

1.  In the project's main folder, create a new file named `README.md`.
2.  Paste the content above into the file and save it.
3.  Add the changes and push them to GitHub:
    ```bash
    git add .
    git commit -m "Add README.md file"
    git push origin main
    ```
