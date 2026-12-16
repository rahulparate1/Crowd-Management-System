
// import { Component } from '@angular/core';
// import {
//   FormBuilder,
//   FormGroup,
//   Validators,
//   ReactiveFormsModule
// } from '@angular/forms';

// @Component({
//   selector: 'app-login',
//   standalone: true,
//   imports: [ReactiveFormsModule],
//   templateUrl: './login.html',
//   styleUrl: './login.scss'
// })
// export class Login {

//   loginForm: FormGroup;
//   showPassword = false;
//   loading = false;

//   constructor(private fb: FormBuilder) {

//     this.loginForm = this.fb.group({
//       email: ['', [
//         Validators.required,
//         Validators.email
//       ]],

//       password: ['', [
//         Validators.required,
//         Validators.minLength(6)
//       ]]
//     });

//   }

//   get f() {
//     return this.loginForm.controls;
//   }

//   togglePassword(): void {
//     this.showPassword = !this.showPassword;
//   }

//   onLogin(): void {

//     if (this.loginForm.invalid) {
//       this.loginForm.markAllAsTouched();
//       return;
//     }

//     console.log('Login form submitted');

//     // Authentication API integration will be added next.

//   }

// }




import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../../core/services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  loginForm: FormGroup;
  showPassword = false;
  loading = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: Auth,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

 
onLogin(): void {
  if (this.loginForm.invalid || this.loading) {
    this.loginForm.markAllAsTouched();
    return;
  }

  this.loading = true;
  this.errorMessage = '';

  const { email, password } = this.loginForm.value;

  this.authService.login(email, password).subscribe({
    // next: (response) => {
    //   console.log('Login successful!');

    //   this.loading = false;
    //   this.router.navigate(['/dashboard']);
    // },

    next: (response) => {
  localStorage.setItem('authToken', response.token);

  this.loading = false;
  this.router.navigate(['/dashboard']);
},
    error: (error) => {
      console.error('Login failed:', error);

      this.loading = false;

      if (error.status === 401) {
        this.errorMessage = 'Invalid email or password.';
      } else {
        this.errorMessage = 'Something went wrong. Please try again.';
      }
    }
  });
}

}
