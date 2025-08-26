# API Endpoints Documentation

## Users

### GET /api/users
Retrieve a list of all users.

- **Responses**:
  - `200 OK`: Returns an array of user objects.

### POST /api/users
Create a new user.

- **Request Body**:
  - `username`: string, required
  - `email`: string, required

- **Responses**:
  - `201 Created`: User successfully created.

## Roles

### GET /api/roles
Retrieve a list of all roles.

- **Responses**:
  - `200 OK`: Returns an array of role objects.