// Environment configuration for development
// This file contains configuration settings that can vary between environments
// Angular CLI will replace this file with environment.prod.ts during production build
export const environment = {
  // API base URL for development
  // This should match the port where your .NET API is running
  apiUrl: 'https://localhost:5001/api',

  // Environment flag
  production: false
};