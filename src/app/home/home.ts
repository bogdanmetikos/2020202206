import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { ToyModel } from '../../models/toy.model';
import { SearchModel } from '../../models/search.model';
import { ToyService } from '../../services/toy.service';
import { Utils } from '../utils';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  imports: [RouterLink, FormsModule, MatCardModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatIconModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  protected allToys = signal<ToyModel[]>([])
  protected toys = signal<ToyModel[]>([])
  protected criteria: SearchModel = this.emptyCriteria()

  constructor(protected utils: Utils) {
    this.utils.showLoading()
    ToyService.getToys()
      .then(rsp => {
        this.allToys.set(rsp.data)
        this.search()
        Swal.close()
      })
      .catch(() => this.utils.showError('Greška pri učitavanju igračaka!'))
  }

  private emptyCriteria(): SearchModel {
    return {
      name: '', description: '', type: 'all', ageGroup: 'all',
      targetGroup: 'all', productionDate: '', maxPrice: '', review: ''
    }
  }

  protected getTypes() {
    return [...new Set(this.allToys().map(t => t.type))]
  }

  protected getAgeGroups() {
    return [...new Set(this.allToys().map(t => t.ageGroup))]
  }


  protected averageRating(toy: ToyModel) {
    if (toy.reviews.length === 0)
      return 0
    const sum = toy.reviews.reduce((acc, r) => acc + r.rating, 0)
    return Math.round((sum / toy.reviews.length) * 10) / 10
  }

  protected search() {
    this.toys.set(ToyService.filter(this.allToys(), this.criteria))
  }

  protected reset() {
    this.criteria = this.emptyCriteria()
    this.search()
  }
}
