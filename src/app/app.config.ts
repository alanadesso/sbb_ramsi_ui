/**
 * Application configuration for the Angular standalone application.
 * Defines global providers and services available throughout the application.
 * 
 * @fileoverview Main application configuration and dependency injection setup
 */

import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';

/**
 * Global application configuration object.
 * Configures dependency injection providers for the entire application.
 * 
 * @constant {ApplicationConfig} appConfig
 * @property {Provider[]} providers - Array of dependency injection providers
 */
export const appConfig: ApplicationConfig = {
  providers: [
    /** Provides HTTP client functionality for API requests */
    provideHttpClient()
  ]
};
