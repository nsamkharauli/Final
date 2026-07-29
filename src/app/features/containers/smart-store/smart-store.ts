import { Component, inject, OnInit, signal } from '@angular/core';
import { Store } from '../../services/store';
import { Category, Product } from '../../models/model';
import { DproductList } from '../../components/dproduct-list/dproduct-list';
import { DcategoryList } from '../../components/dcategory-list/dcategory-list';

@Component({
  selector: 'app-smart-store',
  imports: [DproductList,DcategoryList],
  templateUrl: './smart-store.html',
  styleUrl: './smart-store.scss',
})
export class SmartStore implements OnInit{

  private storeService=inject(Store)
  categories=signal<Category[]>([]);
  products=signal<Product[]>([]);

  take = 5;
  page = 1;
  totalPages= signal<number>(1)


ngOnInit(): void {
  this.storeService.getCategories().subscribe(res=>{
    this.categories.set(res.data)
  });

  this.loadProducts();
}


loadProducts(): void {
  this.storeService.getProducts(this.take, this.page).subscribe(res=>{
    this.products.set(res.data.items);
    this.totalPages.set(res.data.totalPages)
  })
}
  


nextPage(): void {
    if (this.page < this.totalPages()) {
      this.page++;
      this.loadProducts();
    }
  }

  prevPage(): void {
    if (this.page > 1) {
      this.page--;
      this.loadProducts();
    }
  }
}


