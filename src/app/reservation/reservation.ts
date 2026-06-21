import { Component, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { ToyModel } from '../../models/toy.model';
import { ToyService } from '../../services/toy.service';
import { UserService } from '../../services/user.service';
import { Utils } from '../utils';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink, MatCardModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatIconModule],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css'
})
export class Reservation {
  protected toy = signal<ToyModel | null>(null)
  protected form: FormGroup | undefined

  constructor(
    private route: ActivatedRoute,
    private formBuilder: FormBuilder,
    private router: Router,
    protected utils: Utils
  ) {
    this.route.params.subscribe((params: any) => {
      if (!localStorage.getItem(UserService.ACTIVE_KEY)) {
        sessionStorage.setItem('ref', `/details/${params.id}/book`)
        router.navigateByUrl('/login')
        return
      }

      this.utils.showLoading()
      ToyService.getToyById(Number(params.id))
        .then(toy => {
          this.toy.set(toy)
          this.form = this.formBuilder.group({
            name: new FormControl({ value: toy.name, disabled: true }),
            type: new FormControl({ value: toy.type, disabled: true }),
            price: new FormControl({ value: toy.price + ' RSD', disabled: true }),
            note: ['']
          })
          Swal.close()
        })
        .catch(() => this.utils.showError('Igračka nije pronađena!'))
    })
  }

  onSubmit() {
    if (this.toy() == null) {
      this.utils.showError('Igračka nije učitana!')
      return
    }

    this.utils.showConfirm('Da li želite da rezervišete ovu igračku?', () => {
      try {
        UserService.createReservation(this.toy()!, this.form!.value.note)
        this.utils.showAlert('Igračka je dodata u korpu rezervacija.')
        this.router.navigateByUrl('/cart')
      } catch {
        this.utils.showError('Rezervacija nije uspela!')
      }
    })
  }
}
