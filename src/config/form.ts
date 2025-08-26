export const FormConfig = {
  validation: {
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // Regex for email validation
    password: /^.{8,}$/, // Minimum 8 characters for password
  },
  errorMessages: {
    required: 'This field is required.',
    email: 'Please enter a valid email address.',
    password: 'Password must be at least 8 characters long.'
  },
  autoSaveInterval: 5000 // Auto-save form data every 5 seconds
};