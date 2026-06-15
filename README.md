
# 🦠 COVID-19 India Portal API

A secure REST API built using Node.js, Express.js, SQLite, JWT Authentication, and bcrypt to manage COVID-19 statistics across Indian states and districts.

This project provides authentication, state-wise COVID statistics, district management, and aggregated reporting through RESTful endpoints.

---

## 🚀 Features

- 🔐 User Authentication using JWT
- 🔑 Secure password verification using bcrypt
- 📍 Retrieve all Indian states data
- 📊 Get state-wise COVID statistics
- 🏙️ Add new districts
- ✏️ Update district details
- 🗑️ Delete districts
- 📈 View aggregated COVID statistics
- 🗄️ SQLite database integration
- ⚡ RESTful API architecture

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|-----------|
| Node.js | JavaScript Runtime |
| Express.js | Backend Framework |
| SQLite | Database |
| JWT | Authentication |
| bcrypt | Password Hashing |
| Nodemon | Development Server |

---

## 📂 Project Structure

```
Covid-19-India-Portal/
│
├── app.js
├── package.json
├── covid19India.db
├── package-lock.json
└── README.md
```

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/akulasandhya2614s-eng/Covid-19-India-Portal.git
```

### Navigate to the Project Folder

```bash
cd Covid-19-India-Portal
```

### Install Dependencies

```bash
npm install
```

### Start the Server

```bash
npm start
```

For development mode:

```bash
npm run dev
```

---

## 🔐 Authentication

This API uses JSON Web Tokens (JWT).

### Login

**Endpoint**

```http
POST /login/
```

**Request Body**

```json
{
  "username": "your_username",
  "password": "your_password"
}
```

**Success Response**

```json
{
  "jwtToken": "your_generated_token"
}
```

Include the token in subsequent requests:

```http
Authorization: Bearer <jwtToken>
```

---

## 📌 API Endpoints

### 1. Login

```http
POST /login/
```

Authenticate users and generate JWT tokens.

---

### 2. Get All States

```http
GET /states/
```

Returns the list of all states.

---

### 3. Get State by ID

```http
GET /states/:stateId/
```

Returns details of a specific state.

---

### 4. Add District

```http
POST /districts/
```

Creates a new district record.

---

### 5. Get District Details

```http
GET /districts/:districtId/
```

Returns district information.

---

### 6. Delete District

```http
DELETE /districts/:districtId/
```

Deletes a district.

---

### 7. Update District

```http
PUT /districts/:districtId/
```

Updates district details.

---

### 8. State Statistics

```http
GET /states/:stateId/stats/
```

Returns:

- Total Cases
- Total Cured
- Total Active
- Total Deaths

---

### 9. District State Name

```http
GET /districts/:districtId/details/
```

Returns the state name corresponding to a district.

---

## 📊 Sample State Statistics Response

```json
{
  "totalCases": 125000,
  "totalCured": 118000,
  "totalActive": 4500,
  "totalDeaths": 2500
}
```

---

## 🔒 Security Features

- Passwords secured using bcrypt
- JWT-based authentication
- Protected routes
- Token verification middleware

---

## 🎯 Learning Outcomes

Through this project, I gained hands-on experience with:

- Building REST APIs using Express.js
- Implementing JWT Authentication
- Using SQLite databases
- Writing SQL queries
- Handling CRUD operations
- Securing backend applications

---

## 🔮 Future Enhancements

- Role-based access control
- Environment variable support
- API documentation using Swagger
- Unit and integration testing
- Docker containerization
- Deployment on cloud platforms

---

## 👩‍💻 Author

**Akula Sandhya**

GitHub: https://github.com/akulasandhya2614s-eng

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.
