import { SwaggerUI } from 'swagger-ui';
const swaggerDocument = require('./openapi.yaml');
SwaggerUI({
  dom_id: '#swagger-ui',
  spec: swaggerDocument
});

export default swaggerDocument;