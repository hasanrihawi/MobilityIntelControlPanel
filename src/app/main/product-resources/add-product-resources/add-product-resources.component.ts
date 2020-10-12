import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { ICategory, IBrand } from '@app/main/models/cartegory.model';
import { Observable } from 'rxjs';
import { IProduct, IProductResponce } from '@app/main/models/products.model';
import { ISpecification } from '@app/main/models/specification.model';
import { IProvider } from '@app/main/models/provider.model';
import { ProductResourcesService } from '../product-resources.service';
import { IFilterSelected } from '@app/home/models/attributes.model';
import { IOption } from 'ng-select';
import { map, finalize } from 'rxjs/operators';
import { isSyntheticPropertyOrListener } from '@angular/compiler/src/render3/util';
import { NgxSpinnerService } from 'ngx-spinner';
import { zip } from 'rxjs';

@Component({
  selector: 'add-productresources',
  templateUrl: './add-product-resources.component.html',
})
export class AddProductResourcesComponent implements OnInit {

  constructor(
    revealConfig: NgsRevealConfig,
    private productResources: ProductResourcesService,
    private spinner: NgxSpinnerService
  ) {
    revealConfig.duration = 500;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }
  selectedCategory: string;
  selectedBrand: string;
  selectedProvider: string;
  selectedProduct: string;
  selectedSpec: string;
  categories: Observable<ICategory[]>;
  brands: Observable<IBrand[]>;
  products: Observable<IProduct[]>;
  specification: Observable<ISpecification[]>;
  providers: Observable<IProvider[]>;
  personalInfo = false;

  ngOnInit() {
    this.spinner.show('loader');
    this.categories = this.productResources.getCategories$();
    this.brands = this.productResources.getBrands$();
    this.providers = this.productResources.getProvider$();
    zip(this.categories, this.brands, this.providers).subscribe(
      result => this.spinner.hide('loader'), // result is an array with the responses [respA, respB]
    );
  }

  getProducts() {
    if (this.selectedBrand && this.selectedCategory) {
    this.spinner.show('loader');
      this.productResources.getProduct$({
        brandNames: [this.selectedBrand],
        categoryNames: [this.selectedCategory]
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
      });
    }
  }
  productList: any;
  specList: any;
  getSpec() {
    if (this.selectedProduct) {
    this.spinner.show('loader');
      this.productResources.getSpecification$({
        productReferenceId: this.selectedProduct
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
      });;
    }
  }
  checkText() {
    if (this.urls.startsWith(' '))
      return false;
    else
      if (this.urls && this.selectedProduct && this.selectedSpec && this.selectedProvider) {
        this.ableToSave = true;
      } else
        this.ableToSave = false;
  }
  urls: string;
  ableToSave: boolean = false;
  submit() {
    if (!this.urls) {
      return;
    }
    console.log(this.selectedSpec);
    this.spinner.show('loader');
    this.ableToSave = false;
    var itemsInTextArea = this.urls.split("\n");
    this.productResources.postUrls$({
      specificationReferenceId: this.selectedSpec,
      providerReferenceId: this.selectedProvider,
      urls: itemsInTextArea
    }).subscribe(g => {
      this.urls = "";
      this.spinner.hide('loader');
    });
  }
}
