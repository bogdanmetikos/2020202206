import { Component, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { UserModel } from '../../models/user.model';
import { ReservationModel } from '../../models/reservation.model';
import { UserService } from '../../services/user.service';
import { Utils } from '../utils';

@Component({
  selector: 'app-cart',
  imports: [RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  protected currentUser = signal<UserModel | null>(null)

  constructor(private router: Router, protected utils: Utils) {
    try {
      this.currentUser.set(UserService.getActiveUser())
    } catch {
      this.router.navigate(['/login'])
    }
  }

  protected total() {
    const u = this.currentUser()
    if (!u)
      return 0
    return u.data
      .filter(r => r.status !== 'otkazano')
      .reduce((sum, r) => sum + r.price, 0)
  }

  protected arrive(r: ReservationModel) {
    this.utils.showConfirm('Simulirati prispeće igračke?', () => {
      UserService.updateReservationStatus(r.createdAt, 'pristiglo')
      this.currentUser.set(UserService.getActiveUser())
    })
  }

  protected cancel(r: ReservationModel) {
    this.utils.showConfirm('Otkazati rezervaciju?', () => {
      UserService.updateReservationStatus(r.createdAt, 'otkazano')
      this.currentUser.set(UserService.getActiveUser())
    })
  }

  protected remove(r: ReservationModel) {
    this.utils.showConfirm('Obrisati stavku iz korpe?', () => {
      UserService.removeReservation(r.createdAt)
      this.currentUser.set(UserService.getActiveUser())
    })
  }

  protected saveNote(r: ReservationModel, note: string) {
    UserService.updateReservationNote(r.createdAt, note)
    this.currentUser.set(UserService.getActiveUser())
    this.utils.showAlert('Napomena je sačuvana.')
  }

  protected rate(r: ReservationModel, rating: number) {
    UserService.setReservationRating(r.createdAt, rating)
    this.currentUser.set(UserService.getActiveUser())
  }
}
