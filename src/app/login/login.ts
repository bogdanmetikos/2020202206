import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { UserService } from '../../services/user.service';
import { Utils } from '../utils';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, MatCardModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatIconModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  protected form: FormGroup

  constructor(private formBuilder: FormBuilder, protected router: Router, private utils: Utils) {
    this.form = this.formBuilder.group({
      email: ['demo@primer.rs', [Validators.required, Validators.email]],
      password: ['demo', Validators.required]
    })
  }

  onSubmit() {
    if (!this.form.valid) {
      this.utils.showError('Neispravni podaci u formi!')
      return
    }
    try {
      UserService.login(this.form.value.email, this.form.value.password)
      const url = sessionStorage.getItem('ref') ?? '/cart'
      sessionStorage.removeItem('ref')
      this.router.navigateByUrl(url)
    } catch (e) {
      this.utils.showError('Proverite podatke za prijavu!')
    }
  }
}
