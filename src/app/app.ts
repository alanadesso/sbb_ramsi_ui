/**
 * Root component of the Asset Management application.
 * This component serves as the main container and entry point for the UI.
 * 
 * @fileoverview Main application component with layout and styling
 */

import { Component } from '@angular/core';
import { AssetFormComponent } from './components/asset-form/asset-form.component';

/**
 * AppComponent serves as the root component of the application.
 * Provides the main layout structure and includes the asset form component.
 * Features SBB (Swiss Federal Railways) branding and styling.
 */
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AssetFormComponent],
  template: `
    <div class="app-container">
      <h1>🚆 SBB Asset Management</h1>
      <app-asset-form></app-asset-form>
    </div>
  `,
  styles: [`
    .app-container {
      min-height: 100vh;
      background: #f8f9fa;
      padding: 20px;
    }
    .app-container h1 {
      text-align: center;
      color: #d52b1e;
      margin-bottom: 30px;
    }
  `]
})
export class AppComponent { }

