import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { UserModel } from '../../models/user.model';
import { UserService } from '../../services/user.service';
import { Utils } from '../utils';

@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule, MatCardModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatIconModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {
  protected profileForm: FormGroup
  protected passwordForm: FormGroup
  protected currentUser = signal<UserModel | null>(null)

  constructor(private formBuilder: FormBuilder, private router: Router, public utils: Utils) {
    try {
      this.currentUser.set(UserService.getActiveUser())
    } catch {
      this.router.navigate(['/login'])
    }

    this.profileForm = this.formBuilder.group({
      firstName: [this.currentUser()?.firstName, Validators.required],
      lastName: [this.currentUser()?.lastName, Validators.required],
      phone: [this.currentUser()?.phone, Validators.required],
      address: [this.currentUser()?.address, Validators.required],
      favoriteTypes: [this.currentUser()?.favoriteTypes, Validators.required]
    })

    this.passwordForm = this.formBuilder.group({
      current: ['', Validators.required],
      new: ['', Validators.required],
      repeat: ['', Validators.required]
    })
  }

  protected onProfileSubmit() {
    this.utils.showConfirm('Sačuvati izmene profila?', () => {
      if (!this.profileForm.valid) {
        this.utils.showError('Neispravni podaci u formi')
        return
      }
      UserService.updateUser(this.profileForm.value)
      this.utils.showAlert('Profil je ažuriran!')
    })
  }

  protected onPasswordSubmit() {
    this.utils.showConfirm('Promeniti lozinku?', () => {
      if (!this.passwordForm.valid) {
        this.utils.showError('Neispravni podaci')
        return
      }
      const old = this.currentUser()?.password
      if (old != this.passwordForm.value.current) {
        this.utils.showError('Pogrešna trenutna lozinka')
        return
      }
      if (this.passwordForm.value.new != this.passwordForm.value.repeat) {
        this.utils.showError('Nove lozinke se ne poklapaju!')
        return
      }
      UserService.updateUserPassword(this.passwordForm.value.new)
      this.utils.showAlert('Lozinka je promenjena! Bićete preusmereni na prijavu.')
      UserService.logout()
      this.router.navigateByUrl('/login')
    })
  }
}
