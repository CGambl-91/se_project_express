# WTWR (What to Wear?): Back End

The back-end project is focused on creating a server for the WTWR application. You’ll gain a deeper understanding of how to work with databases, set up security and testing, and deploy web applications on a remote machine. The eventual goal is to create a server with an API and user authorization.

## Running the Project

`npm run start` — to launch the server

`npm run dev` — to launch the server with the hot reload feature

### Testing

Before committing your code, make sure you edit the file `sprint.txt` in the root folder. The file `sprint.txt` should contain the number of the sprint you're currently working on. For ex. 12

## Technologies Used

- Node.js — JavaScript runtime environment
- Express.js — Backend server and API routing
- MongoDB — Database for storing users and clothing items
- Mongoose — Database schemas and models
- Validator — URL validation
- ESLint — JavaScript code quality
- Prettier — Code formatting

## API Endpoints

### Users

- GET /users
- GET /users/:userId
- POST /users

### Clothing Items

- GET /items
- POST /items
- DELETE /items/:id
- PUT /items/:id/likes
- DELETE /items/:id/likes
