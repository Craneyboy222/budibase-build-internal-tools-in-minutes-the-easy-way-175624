import Joi from 'joi';

const schemas = {
  Users: Joi.object({
    username: Joi.string().alphanum().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
  }),
  Roles: Joi.object({
    name: Joi.string().min(3).required(),
  }),
  // Add schemas for other tables as necessary
};

export const validateData = (tableName: string, data: any) => {
  const schema = schemas[tableName];
  if (!schema) {
    throw new Error(`No validation schema defined for table: ${tableName}`);
  }
  const { error } = schema.validate(data);
  if (error) {
    throw new Error(`Validation error: ${error.message}`);
  }
};