/**
 * Unit tests for the main AppComponent.
 * Tests basic component functionality and rendering behavior.
 * 
 * @fileoverview Test suite for the root application component
 */

import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app';

/**
 * Test suite for the AppComponent.
 * Validates component creation and basic rendering functionality.
 */
describe('AppComponent', () => {
  /**
   * Setup test environment before each test case.
   * Configures TestBed with the component and its dependencies.
   */
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  /**
   * Test case: Verify that the AppComponent can be created successfully.
   * Ensures the component instance is truthy (exists and is properly initialized).
   */
  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  /**
   * Test case: Verify that the application title is rendered correctly.
   * Checks if the h1 element contains the expected SBB Asset Management title.
   */
  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('SBB Asset Management');
  });
});
