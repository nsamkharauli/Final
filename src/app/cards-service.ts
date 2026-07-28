import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class CardsService {
  public http=inject(HttpClient)

  signUp(info:any){
    return this.http.post('https://shopapi.stepacademy.ge/api/auth/register', info)
  }

  signIn(info:any){
    return this.http.post('https://shopapi.stepacademy.ge/api/auth/login', info)
  }



}


