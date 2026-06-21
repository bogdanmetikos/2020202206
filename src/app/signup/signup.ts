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
  selector: 'app-signup',
  imports: [ReactiveFormsModule, RouterLink, MatCardModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatIconModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {
  protected form: FormGroup

  constructor(private formBuilder: FormBuilder, protected router: Router, private utils: Utils) {
    this.form = this.formBuilder.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      password: ['', Validators.required],
      repeat: ['', Validators.required],
      favoriteTypes: ['', Validators.required]
    })
  }

  onSubmit() {
    if (!this.form.valid) {
      this.utils.showError('Morate popuniti sva polja profila!')
      return
    }
    if (this.form.value.password !== this.form.value.repeat) {
      this.utils.showError('Lozinke se ne poklapaju!')
      return
    }
    try {
      const formValue: any = this.form.value
      delete formValue.repeat
      UserService.signup(formValue)
      this.utils.showAlert('Nalog je kreiran! Možete se prijaviti.')
      this.router.navigateByUrl('/login')
    } catch (e) {
      console.error(e)
      this.utils.showError('Nedostaju podaci!')
    }
  }
}
