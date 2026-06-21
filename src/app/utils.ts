import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root'
})
export class Utils {
  public formatDate(iso: string) {
    return new Date(iso).toLocaleString('sr-RS', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  public showAlert(text: string) {
    Swal.fire({ icon: 'info', titleText: text, confirmButtonText: 'U redu' })
  }

  public showError(message: string) {
    Swal.fire({ title: 'Ups, došlo je do greške!', confirmButtonText: 'Zatvori', text: message, icon: 'error' })
  }

  public showConfirm(message: string, callback: Function) {
    Swal.fire({
      title: message,
      showCancelButton: true,
      confirmButtonText: 'Da',
      cancelButtonText: 'Ne',
      icon: 'question'
    }).then(result => {
      if (result.isConfirmed) {
        callback()
      }
    })
  }

  public showLoading() {
    Swal.fire({
      title: 'Sačekajte',
      text: 'Učitavamo podatke...',
      didOpen: () => {
        Swal.showLoading()
      }
    })
  }
}
