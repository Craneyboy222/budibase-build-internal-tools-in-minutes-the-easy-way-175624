CREATE TABLE Users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(255) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Roles (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL
);

CREATE TABLE Permissions (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL
);

CREATE TABLE UserRoles (
    user_id INT REFERENCES Users(id),
    role_id INT REFERENCES Roles(id),
    PRIMARY KEY (user_id, role_id)
);

CREATE TABLE Applications (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) UNIQUE NOT NULL,
    owner_id INT REFERENCES Users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE Components (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    application_id INT REFERENCES Applications(id),
    config JSONB
);

CREATE TABLE Workflows (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    application_id INT REFERENCES Applications(id),
    definition JSONB
);

CREATE TABLE Templates (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    content JSONB
);

CREATE TABLE ApplicationTemplates (
    application_id INT REFERENCES Applications(id),
    template_id INT REFERENCES Templates(id),
    PRIMARY KEY (application_id, template_id)
);

CREATE TABLE Integrations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    application_id INT REFERENCES Applications(id),
    configuration JSONB
);