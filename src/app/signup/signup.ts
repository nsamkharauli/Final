import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CardsService } from '../cards-service';

@Component({
  selector: 'app-signup',
  imports: [ReactiveFormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class Signup {
  private service = inject(CardsService)
  public formInfo:FormGroup=new FormGroup({
    firstName:new FormControl(),
    lastName:new FormControl(),
    email:new FormControl(),
    password:new FormControl(),
    
  })

  register(){
    this.service.signUp(this.formInfo.value).subscribe((data:any)=>{
      console.log(data)
    })
  }

}
