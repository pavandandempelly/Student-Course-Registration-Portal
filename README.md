# Student Course Registration Portal

A full-stack course registration application built with Java, Spring Boot, REST APIs, MySQL and React.js.

## Features

- Student CRUD operations
- Course CRUD operations
- Student course registration
- Course capacity validation
- Duplicate registration prevention
- Registration cancellation
- React frontend integrated with REST APIs
- Maven backend build management

## Technologies

- Java 17
- Spring Boot
- Spring Data JPA
- REST APIs
- MySQL
- React.js
- Vite
- Axios
- Maven
- Git/GitHub

## Database Setup

Create the database:

```sql
CREATE DATABASE course_registration;
```

Then edit:

`backend/src/main/resources/application.properties`

and replace:

```properties
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

with your MySQL password.

## Run Backend

Open a terminal in `backend`:

```bash
mvn clean install
mvn spring-boot:run
```

Backend runs at:

`http://localhost:8080`

## Run Frontend

Open another terminal in `frontend`:

```bash
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## REST API Examples

### Create Student

POST `/api/students`

```json
{
  "name": "Pavan",
  "email": "pavan@example.com"
}
```

### Create Course

POST `/api/courses`

```json
{
  "name": "Java Programming",
  "code": "JAVA101",
  "capacity": 30
}
```

### Register Student

POST `/api/registrations`

```json
{
  "studentId": 1,
  "courseId": 1
}
```

## Architecture

The backend follows a layered architecture:

Controller -> Service -> Repository -> Database

This separation keeps API handling, business logic and database access independent and maintainable.
