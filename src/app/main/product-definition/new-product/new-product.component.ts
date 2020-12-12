import { Component, OnInit } from '@angular/core';
import { zip, Observable } from 'rxjs';
import { ICategory, IBrand, ISelectedItem, IAttributeValue } from '@app/main/models/cartegory.model';
import { IProduct, IProductForAdd } from '@app/main/models/products.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { IOption } from 'ng-select';
import { map } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';
import { SnotifyPosition, SnotifyService } from 'ng-snotify';

@Component({
  selector: 'app-new-product',
  templateUrl: './new-product.component.html',
  styleUrls: ['./new-product.component.scss'],
})
export class NewProductComponent implements OnInit {
  constructor(
    revealConfig: NgsRevealConfig,
    private productResources: ProductResourcesService,
    private spinner: NgxSpinnerService,
    private router: Router,
    private snotifyService: SnotifyService,
    private productResourcesService: ProductResourcesService
  ) {
    revealConfig.duration = 500;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }
  selectedCategory: string;
  selectedBrand: string;
  categories: Observable<ICategory[]>;
  brands: Observable<IBrand[]>;
  categoryitems: any;
  brandItems: any;

  ngOnInit(): void {
    this.spinner.show('loader');
    this.categories = this.productResources.getCategories$();
    this.brands = this.productResources.getBrands$();
    zip(this.categories, this.brands).subscribe(
      (result) => {
        this.spinner.hide('loader');
        this.categoryitems = result[0].map((g) => {
          let Iopt: IOption = {
            label: g.name,
            value: g.name,
          };
          return Iopt;
        });
        this.brandItems = result[1].map((g) => {
          let Iopt: IOption = {
            label: g.name,
            value: g.name,
          };
          return Iopt;
        });
      } // result is an array with the responses [respA, respB]
    );
  }
  selecteCategory(item: ISelectedItem) {
    this.selectedCategory = item.name;
  }
  submit() {
    this.spinner.show('loader');
    this.productResourcesService
      .addProduct({
        brandName: this.selectedBrand,
        categoryName: this.selectedCategory,
        name: this.productName,
      })
      .subscribe((g) => {
        this.spinner.hide('loader');
        this.snotifyService.success('Product Added Successfully', {
          position: SnotifyPosition.centerTop,
          timeout: 3000,
        });
        this.router.navigate(['/NewSpecification', { id: g.referenceId }]);
      });
  }
  // getProducts() {
  //   if (this.selectedBrand && this.selectedCategory) {
  //     this.spinner.show('loader');
  //     this.productResources.getProduct$({
  //       brandNames: [this.selectedBrand],
  //       categoryNames: [this.selectedCategory]
  //     }).pipe(
  //       map((body: IProduct[]) => {
  //         return body.map(g => {
  //           let Iopt: IOption = {
  //             label: g.name,
  //             value: g.referenceId
  //           }
  //           return Iopt;
  //         })
  //       }
  //       )
  //     ).subscribe(g => {
  //       this.productList = g;
  //       this.spinner.hide('loader');
  //       this.checkRequrement();
  //     });
  //   }
  // }
  productList: any;
  specList: any;
  activatedButton: boolean = false;
  productName: string;
  checkRequrement() {
    if (this.selectedCategory && this.selectedBrand && this.productName) {
      this.activatedButton = true;
    } else this.activatedButton = false;
  }
}
