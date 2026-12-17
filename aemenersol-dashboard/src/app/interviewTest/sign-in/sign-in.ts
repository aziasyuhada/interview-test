import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.scss',
})
export class SignInComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  username = '';
  password = '';
  errorMessage = '';
  submitting = false;

  onSubmit(): void {
    this.errorMessage = '';

    if (!this.username || !this.password) {
      this.errorMessage = 'Please fill in username and password.';
      return;
    }

    this.submitting = true;
    this.auth.login(this.username.trim(), this.password).subscribe({
      next: () => {
        void this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.submitting = false;
        this.errorMessage = window.electronAPI
          ? 'Sign in failed. API and local PouchDB login both failed.'
          : 'Sign in failed. Check your username and password.';
        this.cdr.detectChanges();
      },
    });
  }
}
