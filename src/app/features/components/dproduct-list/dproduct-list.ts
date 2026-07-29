import { Component, input } from '@angular/core';
import { Product } from '../../models/model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dproduct-list',
  imports: [],
  templateUrl: './dproduct-list.html',
  styleUrl: './dproduct-list.scss',
})
export class DproductList {
products=input<Product[]>([])

}
