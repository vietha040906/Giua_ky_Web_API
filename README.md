Mid-Term Project: RESTful Web Service

Võ Huỳnh Duy Tân 
524H0187

Nguyễn Việt Hà
524H0152

 Technology Stack

Backend: Node.js, Express.js

Database & Cache: MySQL 8.0, Redis (Containerized via Docker)

Frontend/UI: HTML, CSS, JavaScript (Vanilla)

Benchmarking Tool: k6

 Setup Instructions

Follow these exact steps to configure and run the application locally.

1. Prerequisites

Ensure you have the following installed on your machine:

Node.js (v16 or higher)

Docker Desktop (must be running)

Visual Studio Code with the Live Server extension.

DBeaver or any MySQL client.

2. Environment Variables (.env)

Since the .env file is excluded from Git for security, you must create one manually.
Create a .env file in the root directory and add the following configuration:

PORT=3000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_root_password
DB_NAME=web_project
REDIS_HOST=127.0.0.1
REDIS_PORT=6379


(Note: Replace your_root_password and web_project with the credentials matching your docker-compose.yml file if necessary).

3. Install Dependencies

Open your terminal in the project's root directory and run:

npm install


4. Start Docker (Database & Cache)

Launch the MySQL and Redis containers in the background:

docker compose up -d


5. Initialize the Database

Open DBeaver (or your preferred database client).

Connect to the MySQL server running on localhost:3306 using the credentials from your .env file.

Open the database.sql file provided in this repository.

Execute the SQL script to create the products table and insert the initial mock data.

6. Start the Backend Server

In your terminal, start the Express application:

npm run dev


The terminal should output: Server đang chạy tại http://localhost:3000 and Đã kết nối với Redis Cache.

7. Run the Frontend UI

In VS Code, navigate to the ui folder and right-click on index.html.

Select "Open with Live Server" (or click "Go Live" at the bottom right).

The UI will open in your default browser (typically at http://127.0.0.1:5500/ui/index.html).

Click the Execute button to fetch data from the API.

API Features & Testing Guide

The core endpoint is GET /api/products. It accepts the following query parameters:

Pagination: ?page=1&limit=10 (Handled on the server-side).

Cache Bypass: ?cache=off (Forces the API to fetch from MySQL instead of Redis).

Rate Limiting: The API is protected by express-rate-limit. Sending rapid requests (e.g., clicking "Send 5 quick requests" on the UI) will trigger a 429 Too Many Requests error.

 Experimental Benchmark (k6)

To reproduce our performance benchmarking results comparing Latency and Throughput (with vs. without Redis Cache):

Temporarily disable or loosen the rate limiter in server.js to prevent HTTP 429 errors during the load test.

Run the benchmarking script in the terminal:

k6 run benchmark.js


Check the CLI output for http_req_duration (Latency) and http_reqs (Throughput).

Walkthrough video: https://youtu.be/7jWb8yqE6n0?si=tkGaS8PhAB2nCkAO
