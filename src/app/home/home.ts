import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Store } from '../features/services/store';
import { CardsService } from '../cards-service';
import { Category, Product } from '../features/models/model';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit{
private storeService=inject(Store)
private authService=inject(CardsService)
private router=inject(Router)

categories = signal<Category[]>([])
products = signal<Product[]>([])

ngOnInit(): void {
  this.storeService.getCategories().subscribe(res =>{
    this.categories.set(res.data)
  })

  this.storeService.getProducts(4,1).subscribe(res=>{
    this.products.set(res.data.items)

  })
}
addToCart(event: Event, product: Product): void {
    event.preventDefault(); 
    event.stopPropagation();

    if (!this.authService.isLoggedIn()) {
      this.router.navigate(['/auth']);
      return;
    }

    
    console.log('add to cart', product.id);
  }

  stars(rating: number): number[] {
    return Array.from({ length: 5 }, (_, i) => i);
  }

}
