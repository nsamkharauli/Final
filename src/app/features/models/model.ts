export interface Category{ 
  id:number;
  name:string; 
  imageUrl:string;
  description:string;
  productCount:number;
  canDelete:boolean;
}

export interface Product{
  id:number;
  stock:number;
  name:string;
  brand:string;
  model:string;
  price:number;
  imageUrl:string;
  isFavorite:boolean;
  rating:number;
  createdAt:string;
  canDelete:boolean;
  category:Category;

}

export interface ProductResponse{
  data:{
    currentPage: number;
    hasMore: boolean;
    items: Product[];
    pageSize: number;
    totalCount: number;
    totalPages: number;
  }
}

export interface CategoryResponse{
  data:Category[];
  }