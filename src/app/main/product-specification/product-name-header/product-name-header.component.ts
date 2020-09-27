import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';
import { IProduct } from '@app/main/models/products.model';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-product-name-header',
  templateUrl: './product-name-header.component.html'

})
export class ProductNameHeaderComponent implements OnInit {
  @Input() productId: string;
  @Input() productData: IProduct;
  @Output() productInfo = new EventEmitter<IProduct>();

  constructor(private productResourcesService: ProductResourcesService,) {

  }
  ngOnInit(): void {
    if (this.productId)
      this.productResourcesService.getProduct$({
        productReferenceId: this.productId
      }).subscribe(g => {
        this.product = g[0];
        this.productInfo.emit(this.product);
      });
    else {
      this.product = this.productData;
    }
  }
  product: IProduct = new IProduct();
}
