import { Component, signal } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { UserService } from '../services/user.service';
import { Utils } from './utils';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, MatToolbarModule, MatButtonModule, MatIconModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected currentUser = signal<string | null>(null)

  constructor(protected router: Router, protected utils: Utils) {
    this.currentUser.set(localStorage.getItem(UserService.ACTIVE_KEY))
  }

  hasAuth() {
    return localStorage.getItem(UserService.ACTIVE_KEY) != null
  }

  logoutNow() {
    this.utils.showConfirm('Da li želite da se odjavite?', () => {
      UserService.logout()
      this.currentUser.set(null)
      this.router.navigateByUrl('/login')
    })
  }
}
