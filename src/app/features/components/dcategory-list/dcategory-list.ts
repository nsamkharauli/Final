import { Component, input } from '@angular/core';
import { Category } from '../../models/model';

@Component({
  selector: 'app-dcategory-list',
  imports: [],
  templateUrl: './dcategory-list.html',
  styleUrl: './dcategory-list.scss',
})
export class DcategoryList {
  categories=input<Category[]>([])
}
