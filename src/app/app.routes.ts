import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Details } from './details/details';
import { Reservation } from './reservation/reservation';
import { Cart } from './cart/cart';
import { Profile } from './profile/profile';
import { Login } from './login/login';
import { Signup } from './signup/signup';

export const routes: Routes = [
    { path: '', title: 'Početna', component: Home },
    { path: 'login', title: 'Prijava', component: Login },
    { path: 'signup', title: 'Registracija', component: Signup },
    { path: 'cart', title: 'Korpa', component: Cart },
    { path: 'profile', title: 'Profil', component: Profile },
    { path: 'details/:id/book', title: 'Rezervacija', component: Reservation },
    { path: 'details/:id', title: 'Detalji', component: Details },
    { path: '**', redirectTo: '' }
]
