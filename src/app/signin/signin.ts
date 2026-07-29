import { Component, inject } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CardsService } from '../cards-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-signin',
  imports: [ReactiveFormsModule],
  templateUrl: './signin.html',
  styleUrl: './signin.scss',
})
export class Signin {

  private service = inject(CardsService)
  private router = inject(Router)


  formInfo= new FormGroup({
    email: new FormGroup(''),
    password: new FormGroup('')
  })

  logIn(){
    this.service
  }


}
