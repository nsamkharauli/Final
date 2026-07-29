import { HttpClient } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { AuthUser, LogInRes } from './authmodel';

@Service()
export class CardsService {
  public http=inject(HttpClient)

  currentUser = signal<AuthUser | null>(this.loadUser());
  isLoggedIn = computed(() => !!this.currentUser());

  signUp(info:any){
    return this.http.post('https://shopapi.stepacademy.ge/api/auth/register', info)
  }

  signIn(info:any){
    return this.http.post<LogInRes>('https://shopapi.stepacademy.ge/api/auth/login', info)
  }

  setSession(token:string, user:AuthUser){
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  this.currentUser.set(user)
  }

  logOut() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUser.set(null);
  }

  private loadUser (): AuthUser | null {
    const ress = localStorage.getItem('user');
    return ress ? JSON.parse(ress) : null;
  }


}


