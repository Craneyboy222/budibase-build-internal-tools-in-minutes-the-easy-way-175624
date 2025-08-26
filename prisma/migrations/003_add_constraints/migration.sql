ALTER TABLE Components ADD CONSTRAINT fk_application_components FOREIGN KEY (application_id) REFERENCES Applications(id);
ALTER TABLE Workflows ADD CONSTRAINT fk_application_workflows FOREIGN KEY (application_id) REFERENCES Applications(id);
ALTER TABLE ApplicationTemplates ADD CONSTRAINT fk_application_templates FOREIGN KEY (application_id) REFERENCES Applications(id);
ALTER TABLE ApplicationTemplates ADD CONSTRAINT fk_templates_application FOREIGN KEY (template_id) REFERENCES Templates(id);
ALTER TABLE Integrations ADD CONSTRAINT fk_application_integrations FOREIGN KEY (application_id) REFERENCES Applications(id);