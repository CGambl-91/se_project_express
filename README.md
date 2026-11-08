# WTWR (What to Wear?): Back-End Authentication & Authorization

The back-end project is focused on creating a server for the WTWR application. You’ll gain a deeper understanding of how to work with databases, set up security and testing, and deploy web applications on a remote machine. The eventual goal is to create a server with an API and user authorization.

## Running the Project

`npm run dev` — to launch the server with the hot reload feature

`npm run lint` - to check for consistent code, syntax errors, and bugs

## Technologies Used

- Node.js — JavaScript runtime environment
- Express.js — Backend server and API routing
- MongoDB — Database for storing users and clothing items
- Mongoose — Database schemas and models
- Validator — URL validation
- ESLint — JavaScript code quality
- Prettier — Code formatting

### Users

- POST /signup
- POST /signin
- GET /users/me
- PATCH /users/me

### Clothing Items

- GET /items
- POST /items
- DELETE /items/:id
- PUT /items/:id/likes
- DELETE /items/:id/likes

## Project Pitch Videos

Check out [this video] (https://www.loom.com/share/ad3a53f83d684918bf14d6ce79b703ba), where I describe my project
and some challenges I faced while building it:
