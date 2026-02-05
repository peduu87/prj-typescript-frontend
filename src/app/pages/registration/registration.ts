import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Users } from '../../services/users/users';

@Component({
  selector: 'app-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration {
  fb = inject(FormBuilder);
  users = inject(Users);
  router = inject(Router);

  registerForm = this.fb.group({
    name: [''],
    email: [''],
    password: ['']
  });

  onRegister() {
    this.users.getAll().subscribe(usersList => {
      const emailExists = (usersList as any[]).some(user => user.email === this.registerForm.value.email);
      if (emailExists) {
        console.error('Email already registered.');
        alert('Email already registered.');
        return;
      }

      if (this.registerForm.valid) {
        this.users.create(
          this.registerForm.value.name!,
          this.registerForm.value.email!,
          this.registerForm.value.password!
        ).subscribe({
          next: (response) => {
            console.log('User created:', response);
            this.router.navigate(['/login']);
          },
          error: (error) => {
            console.error('Error creating user:', error);
          }
        });
      }
    });
  }
}
