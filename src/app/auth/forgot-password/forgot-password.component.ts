import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit {
  recoveryForm: FormGroup;
  selectedUserType: 'doctor' | 'patient' | null = null;
  currentStep = 1;
  isLoading = false;
  showNewPassword = false;
  showConfirmPassword = false;
  resendCooldown = 0;

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.recoveryForm = this.createForm();
  }

  ngOnInit(): void {}

  createForm(): FormGroup {
    return this.fb.group({
      // Step 1: User Type (handled by component state)
      
      // Step 2: Identity Verification
      doctorId: [''],
      patientId: [''],
      email: ['', [Validators.required, Validators.email]],
      department: [''],
      dateOfBirth: [''],
      
      // Step 3: Password Reset
      verificationCode: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
      newPassword: ['', [Validators.required, Validators.minLength(8), this.passwordValidator]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }

  // Custom Validators
  passwordValidator(control: AbstractControl) {
    const password = control.value;
    if (!password) return null;

    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasMinimumLength = password.length >= 8;

    const passwordValid = hasUpperCase && hasLowerCase && hasNumbers && hasMinimumLength;
    return passwordValid ? null : { passwordStrength: true };
  }

  passwordMatchValidator(control: AbstractControl) {
    const password = control.get('newPassword');
    const confirmPassword = control.get('confirmPassword');

    if (!password || !confirmPassword) return null;
    return password.value === confirmPassword.value ? null : { passwordMismatch: true };
  }

  // User Type Selection
  selectUserType(userType: 'doctor' | 'patient'): void {
    this.selectedUserType = userType;
    this.updateValidators();
  }

  updateValidators(): void {
    // Reset all validators
    ['doctorId', 'patientId', 'department', 'dateOfBirth'].forEach(field => {
      this.recoveryForm.get(field)?.clearValidators();
    });

    // Set validators based on user type
    if (this.selectedUserType === 'doctor') {
      this.recoveryForm.get('doctorId')?.setValidators([Validators.required]);
      this.recoveryForm.get('department')?.setValidators([Validators.required]);
    } else if (this.selectedUserType === 'patient') {
      this.recoveryForm.get('patientId')?.setValidators([Validators.required]);
      this.recoveryForm.get('dateOfBirth')?.setValidators([Validators.required]);
    }

    this.recoveryForm.updateValueAndValidity();
  }

  // Step Navigation
  nextStep(): void {
    if (this.isStepValid()) {
      this.currentStep++;
      
      // Send verification code when moving to step 3
      if (this.currentStep === 3) {
        this.sendVerificationCode();
      }
    }
  }

  previousStep(): void {
    this.currentStep--;
  }

  isStepValid(): boolean {
    switch (this.currentStep) {
      case 1:
        return this.selectedUserType !== null;
      case 2:
        if (this.selectedUserType === 'doctor') {
          return this.areFieldsValid(['doctorId', 'email', 'department']);
        } else {
          return this.areFieldsValid(['patientId', 'email', 'dateOfBirth']);
        }
      case 3:
        return this.areFieldsValid(['verificationCode', 'newPassword', 'confirmPassword']);
      default:
        return false;
    }
  }

  areFieldsValid(fields: string[]): boolean {
    return fields.every(field => {
      const control = this.recoveryForm.get(field);
      return control ? control.valid : false;
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.recoveryForm.get(fieldName);
    return control ? control.invalid && (control.dirty || control.touched) : false;
  }

  // Password Strength
  getPasswordStrength(): string {
    const password = this.recoveryForm.get('newPassword')?.value;
    if (!password) return 'none';

    const strength = 
      (/[A-Z]/.test(password) ? 1 : 0) +
      (/[a-z]/.test(password) ? 1 : 0) +
      (/\d/.test(password) ? 1 : 0) +
      (password.length >= 8 ? 1 : 0);

    if (strength <= 2) return 'weak';
    if (strength === 3) return 'medium';
    return 'strong';
  }

  // Password requirements status
  get hasMinLength(): boolean {
    return this.recoveryForm.get('newPassword')?.value?.length >= 8;
  }

  get hasUpperCase(): boolean {
    return /[A-Z]/.test(this.recoveryForm.get('newPassword')?.value);
  }

  get hasLowerCase(): boolean {
    return /[a-z]/.test(this.recoveryForm.get('newPassword')?.value);
  }

  get hasNumber(): boolean {
    return /\d/.test(this.recoveryForm.get('newPassword')?.value);
  }

  // UI Helpers
  togglePasswordVisibility(field: 'new' | 'confirm'): void {
    if (field === 'new') {
      this.showNewPassword = !this.showNewPassword;
    } else {
      this.showConfirmPassword = !this.showConfirmPassword;
    }
  }

  // Verification Code
  sendVerificationCode(): void {
    // Simulate sending verification code
    console.log('Sending verification code to:', this.recoveryForm.get('email')?.value);
    this.startResendCooldown();
  }

  resendCode(): void {
    this.sendVerificationCode();
  }

  startResendCooldown(): void {
    this.resendCooldown = 60;
    const interval = setInterval(() => {
      this.resendCooldown--;
      if (this.resendCooldown <= 0) {
        clearInterval(interval);
      }
    }, 1000);
  }

  // Form Submission
  onSubmit(): void {
    if (this.recoveryForm.invalid) {
      this.markFormGroupTouched();
      return;
    }

    this.isLoading = true;
    
    // Simulate API call
    setTimeout(() => {
      this.isLoading = false;
      this.currentStep = 4; // Move to success step
      
      console.log('Password reset data:', {
        userType: this.selectedUserType,
        ...this.recoveryForm.value
      });
    }, 2000);
  }

  markFormGroupTouched(): void {
    Object.keys(this.recoveryForm.controls).forEach(key => {
      this.recoveryForm.get(key)?.markAsTouched();
    });
  }

  // Success Actions
  goToLogin(): void {
    this.router.navigate(['/login']);
  }

  resetProcess(): void {
    this.currentStep = 1;
    this.selectedUserType = null;
    this.recoveryForm.reset();
    this.showNewPassword = false;
    this.showConfirmPassword = false;
    this.resendCooldown = 0;
  }
}