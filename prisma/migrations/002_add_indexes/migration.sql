CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_applications_name ON Applications(name);
CREATE INDEX idx_components_application_id ON Components(application_id);
CREATE INDEX idx_workflows_application_id ON Workflows(application_id);