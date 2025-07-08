/**
 * Main entry point for the Angular application.
 * This file bootstraps the application using Angular's standalone API.
 * 
 * @fileoverview Application bootstrap configuration and initialization
 */

import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { appConfig } from './app/app.config';

/**
 * Bootstrap the Angular application with the root component and configuration.
 * Initializes the application and starts the Angular framework.
 * 
 * @throws Will log any bootstrap errors to the console
 */
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
