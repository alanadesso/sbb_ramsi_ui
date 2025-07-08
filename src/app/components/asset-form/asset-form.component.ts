import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AssetService } from '../../services/asset.service';
import { Asset, AssetStatus } from '../../models/asset.model';

/**
 * Component for creating and managing asset forms.
 * Provides a reactive form interface for asset creation with validation and error handling.
 */
@Component({
  selector: 'app-asset-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './asset-form.component.html',
  styleUrls: ['./asset-form.component.css']
})
export class AssetFormComponent implements OnInit {
  /** Reactive form group for asset creation */
  assetForm: FormGroup;
  
  /** Available asset status options for the dropdown */
  assetStatuses = Object.values(AssetStatus);
  
  /** Available asset types for the dropdown */
  assetTypes = ['Switch', 'Signal', 'Track Sensor', 'Power System'];
  
  /** Flag to indicate if form submission is in progress */
  isSubmitting = false;
  
  /** Flag to show success message after successful submission */
  submitSuccess = false;

  /**
   * Constructor initializes the component with required services.
   * @param fb - Angular FormBuilder for creating reactive forms
   * @param assetService - Service for asset data operations
   */
  constructor(
    private fb: FormBuilder,
    private assetService: AssetService
  ) {
    this.assetForm = this.createForm();
  }

  /**
   * Angular lifecycle hook called after component initialization.
   * Sets up additional form validation rules.
   */
  ngOnInit(): void {
    this.setupFormValidation();
  }

  /**
   * Creates and configures the reactive form with validation rules.
   * @returns FormGroup with all form controls and their validators
   */
  private createForm(): FormGroup {
    return this.fb.group({
      assetNumber: ['', [
        Validators.required,
        Validators.pattern(/^[A-Z]{2,3}-[A-Z]{3}-\d{3}$/)
      ]],
      assetType: ['', Validators.required],
      location: ['', [Validators.required, Validators.minLength(5)]],
      status: [AssetStatus.OPERATIONAL, Validators.required],
      lastMaintenanceDate: ['', Validators.required],
      description: ['', Validators.maxLength(500)]
    });
  }

  /**
   * Sets up additional form validation rules after form initialization.
   * Adds custom validators that require access to form state.
   */
  private setupFormValidation(): void {
    // Custom validator for maintenance date (not in future)
    const maintenanceDateControl = this.assetForm.get('lastMaintenanceDate');
    maintenanceDateControl?.setValidators([
      Validators.required,
      this.pastDateValidator
    ]);
  }

  /**
   * Custom validator to ensure maintenance date is not in the future.
   * @param control - The form control to validate
   * @returns Validation error object or null if valid
   */
  pastDateValidator(control: any) {
    if (!control.value) return null;
    const selectedDate = new Date(control.value);
    const today = new Date();
    return selectedDate <= today ? null : { futureDate: true };
  }

  /**
   * Handles form submission with validation and API call.
   * Validates form, formats data, and submits to the asset service.
   */
  onSubmit(): void {
    if (this.assetForm.valid) {
      this.isSubmitting = true;
      const formData = this.assetForm.value;

      // Format date for API
      formData.lastMaintenanceDate = new Date(formData.lastMaintenanceDate).toISOString();

      this.assetService.createAsset(formData).subscribe({
        next: (response) => {
          console.log('Asset created:', response);
          this.submitSuccess = true;
          this.assetForm.reset();
          this.assetForm.patchValue({ status: AssetStatus.OPERATIONAL });
          this.assetService.loadAssets(); // Refresh asset list
          this.isSubmitting = false;

          // Hide success message after 3 seconds
          setTimeout(() => this.submitSuccess = false, 3000);
        },
        error: (error) => {
          console.error('Error creating asset:', error);
          this.isSubmitting = false;
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  /**
   * Marks all form controls as touched to trigger validation display.
   * Used when form is submitted with invalid data.
   */
  private markFormGroupTouched(): void {
    Object.keys(this.assetForm.controls).forEach(key => {
      const control = this.assetForm.get(key);
      control?.markAsTouched();
    });
  }

  /**
   * Gets the appropriate error message for a specific form field.
   * @param fieldName - Name of the form field to get error for
   * @returns User-friendly error message string
   */
  getFieldError(fieldName: string): string {
    const field = this.assetForm.get(fieldName);
    if (field?.errors && field.touched) {
      if (field.errors['required']) return `${fieldName} is required`;
      if (field.errors['pattern']) return 'Format: XX-XXX-000';
      if (field.errors['minlength']) return 'Minimum 5 characters';
      if (field.errors['maxlength']) return 'Maximum 500 characters';
      if (field.errors['futureDate']) return 'Date cannot be in the future';
    }
    return '';
  }

  /**
   * Determines if a form field should display as invalid.
   * @param fieldName - Name of the form field to check
   * @returns True if field is invalid and touched, false otherwise
   */
  isFieldInvalid(fieldName: string): boolean {
    const field = this.assetForm.get(fieldName);
    return !!(field?.invalid && field.touched);
  }
}
