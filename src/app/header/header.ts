import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from "@angular/router";
import { CardsService } from '../cards-service';
import { Store } from '../features/services/store';
import { Category } from '../features/models/model';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit {
  private storeService =inject(Store);
  categories = signal<Category[]>([]);

  ngOnInit(): void {
    
    this.storeService.getCategories().subscribe(res => {
      this.categories.set(res.data)
    })
  }

  // authService = inject(CardsService)

  // logOut(){
  //   this.authService.logout()
  // }

}
