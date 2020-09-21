import { Component, OnInit, Input } from '@angular/core';
import { IProduct } from '@app/main/models/products.model';

@Component({
  selector: '[app-product-definition-row]',
  templateUrl: './product-definition-row.component.html',
  styleUrls: ['./product-definition-row.component.scss']
})
export class ProductDefinitionRowComponent  implements OnInit {
  @Input() value: IProduct;
  constructor() { }
 
  ngOnInit(): void {
   
  }
 
}
