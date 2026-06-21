import { Component, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { ToyModel } from '../../models/toy.model';
import { ToyService } from '../../services/toy.service';
import { Utils } from '../utils';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-details',
  imports: [RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatListModule],
  templateUrl: './details.html',
  styleUrl: './details.css'
})
export class Details {
  protected toy = signal<ToyModel | null>(null)

  constructor(private route: ActivatedRoute, protected utils: Utils) {
    this.utils.showLoading()
    this.route.params.subscribe((params: any) => {
      ToyService.getToyById(Number(params.id))
        .then(toy => {
          this.toy.set(toy)
          Swal.close()
        })
        .catch(() => this.utils.showError('Igračka nije pronađena!'))
    })
  }

  protected stars(n: number) {
    return '★'.repeat(n)
  }
}
