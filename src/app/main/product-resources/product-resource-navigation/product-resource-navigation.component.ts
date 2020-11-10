import { Component, OnInit } from '@angular/core';
import { zip, Observable } from 'rxjs';
import { ICategory, IBrand } from '@app/main/models/cartegory.model';
import { IProduct, IProductResponce } from '@app/main/models/products.model';
import { ISpecification } from '@app/main/models/specification.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ProductResourcesService } from '../product-resources.service';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { IOption } from 'ng-select';
import { map } from 'rxjs/operators';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-resource-navigation',
  templateUrl: './product-resource-navigation.component.html',
  styleUrls: ['./product-resource-navigation.component.scss']
})
export class ProductResourceNavigationComponent implements OnInit {

  constructor(
    revealConfig: NgsRevealConfig,
    private productResources: ProductResourcesService,
    private spinner: NgxSpinnerService,
    private router:Router
  ) {
    revealConfig.duration = 500;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }
  selectedCategory: string;
  selectedBrand: string;
  selectedProduct: string;
  selectedSpec: string;
  categories: Observable<ICategory[]>;
  brands: Observable<IBrand[]>;
  products: Observable<IProduct[]>;
  specification: Observable<ISpecification[]>;


  ngOnInit(): void {
    this.spinner.show('loader');
    this.categories = this.productResources.getCategories$();
    this.brands = this.productResources.getBrands$();
    zip(this.categories, this.brands).subscribe(
      result => this.spinner.hide('loader'), // result is an array with the responses [respA, respB]
    );
  }

  submit() {
    this.router.navigate(['/DiscoverSpecificationResources', { id: this.selectedSpec }]);
  }

  getProducts() {
    if (this.selectedBrand && this.selectedCategory) {
      this.spinner.show('loader');
      this.productResources.getProduct$({
        brandNames: [this.selectedBrand],
        categoryNames: [this.selectedCategory],
        take:10000,
        skip:0
      }).pipe(
        map((body: IProductResponce) => {
          return body.result.map(g => {
            let Iopt: IOption = {
              label: g.name,
              value: g.referenceId
            }
            return Iopt;
          })
        }
        )
      ).subscribe(g => {
        this.productList = g;
        this.spinner.hide('loader');
        this.checkRequrement();
      });
    }
  }
  productList: any;
  specList: any;
  activatedButton: boolean = false;
  checkRequrement() {
    if (this.selectedCategory && this.selectedBrand && this.selectedProduct && this.selectedSpec) {
      this.activatedButton = true;
    }
    else
      this.activatedButton = false;
  }
  
  getSpec() {
    if (this.selectedProduct) {
      this.spinner.show('loader');
      this.productResources.getSpecification$({
        productReferenceId: this.selectedProduct,
        take:10000,
        skip:0
      }).pipe(
        map((body: ISpecification[]) => {
          return body.map(g => {
            let Iopt: IOption = {
              label: g.name,
              value: g.referenceId
            }
            return Iopt;
          })
        }
        )
      ).subscribe(g => {
        this.specList = g;
        this.spinner.hide('loader');
        this.checkRequrement();
      });;
    }
  }
}

