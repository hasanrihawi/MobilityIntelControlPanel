import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { ICategory, IBrand, ISelectedItem, IAttributeValue } from '@app/main/models/cartegory.model';
import { Observable } from 'rxjs';
import { IProduct, IProductResponce } from '@app/main/models/products.model';
import { ISpecification, ISpecificationAttribute, ISpecificationRequest } from '@app/main/models/specification.model';
import { ProductResourcesService } from '../product-resources.service';
import { IFilterSelected } from '@app/home/models/attributes.model';
import { IOption } from 'ng-select';
import { map, finalize, tap, retry } from 'rxjs/operators';
import { isSyntheticPropertyOrListener } from '@angular/compiler/src/render3/util';
import { NgxSpinnerService } from 'ngx-spinner';
import { zip } from 'rxjs';
import { Router } from '@angular/router';
import { SnotifyPosition, SnotifyService } from 'ng-snotify';

@Component({
  selector: 'add-productresources',
  templateUrl: './add-product-resources.component.html',
})
export class AddProductResourcesComponent implements OnInit {
  constructor(
    revealConfig: NgsRevealConfig,
    private productResources: ProductResourcesService,
    private spinner: NgxSpinnerService,
    private snotifyService: SnotifyService,
    private router: Router
  ) {
    revealConfig.duration = 500;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }
  selectedCategoryString: string;
  selectedBrand: string;
  selectedProduct: string;
  selectedSpec: string;
  categories: ICategory[];
  brands: Observable<IBrand[]>;
  products: Observable<IProduct[]>;
  specification: Observable<ISpecification[]>;
  personalInfo = false;

  ngOnInit() {
    this.spinner.show('loader');
    this.productResources.getCategories$().subscribe((g) => {
      this.categories = g;
    });

    this.brands = this.productResources.getBrands$();
    zip(this.brands).subscribe(
      (result) => this.spinner.hide('loader') // result is an array with the responses [respA, respB]
    );
  }

  getProducts() {
    if (this.selectedBrand && this.selectedCategoryString) {
      this.spinner.show('loader');
      this.productResources
        .getProduct$({
          brandNames: [this.selectedBrand],
          categoryNames: [this.selectedCategoryString],
          skip: 0,
          take: 10000,
        })
        .pipe(
          map((body: IProductResponce) => {
            return body.result.map((g) => {
              let Iopt: IOption = {
                label: g.name,
                value: g.referenceId,
              };
              return Iopt;
            });
          })
        )
        .subscribe((g) => {
          this.productList = g;
          this.spinner.hide('loader');
        });
      this.categoryDetails = this.categories.find((g) => g.name == this.selectedCategoryString);
    }
  }
  showNoSpecMessage: boolean = false;
  showCategoryDetails: boolean = false;
  categoryDetails: ICategory;
  productList: any;
  specList: any;
  allSpecDetails: ISpecification[];
  getSpec() {
    if (this.selectedProduct) {
      this.spinner.show('loader');
      this.productResources
        .getSpecification$({
          productReferenceId: this.selectedProduct,
          take: 10000,
          skip: 0,
        })
        .pipe(
          tap((data) => {
            this.allSpecDetails = data;
          }),
          map((body: ISpecification[]) => {
            return body.map((g) => {
              let Iopt: IOption = {
                label: g.name,
                value: g.referenceId,
              };
              return Iopt;
            });
          })
        )
        .subscribe((g) => {
          this.specList = g;
          this.spinner.hide('loader');
        });
    }
  }
  checkText() {
    if (this.urls.startsWith(' ')) return false;
    else if (this.urls && this.selectedProduct && this.selectedSpec) {
      this.ableToSave = true;
    } else this.ableToSave = false;
  }
  urls: string;
  urlResult: any;
  ableToSave: boolean = false;
  submit() {
    if (!this.urls) {
      return;
    }
    this.spinner.show('loader');
    this.ableToSave = false;
    var itemsInTextArea = this.urls.split('\n');
    this.productResources
      .postUrls$({
        specificationReferenceId: this.selectedSpec,
        urls: itemsInTextArea,
      })
      .subscribe(
        (g) => {
          this.urls = '';
          this.urlResult = g;
          this.snotifyService.info('request has been processed, Please check the output for details', {
            position: SnotifyPosition.centerTop,
            timeout: 30000,
            buttons: [
              {
                text: 'OK',
                action: (toast) => {
                  this.snotifyService.remove(toast.id);
                },
                bold: true,
              },
            ],
          });
          this.spinner.hide('loader');
        },
        (error) => {
          this.snotifyService.error(
            'URLs not Added, please make sure that you are trying to add valid urls from one of the supported providers in the system',
            {
              position: SnotifyPosition.centerTop,
              timeout: 30000,
              showProgressBar: true,
              buttons: [
                {
                  text: 'OK',
                  action: (toast) => {
                    this.snotifyService.remove(toast.id);
                  },
                  bold: true,
                },
              ],
            }
          );
          this.spinner.hide('loader');
        }
      );
  }

  filteredSpecItem: ISpecification[];
  specFilter: ISelectedItem[] = [];

  selectedFilterItem(item: ISelectedItem) {
    this.specFilter = this.specFilter.filter((g) => g.name != item.name);
    this.specFilter.push(item);
    this.updateSpecWithFilterSelection();
    if (this.specList.length == 0) {
      this.showNoSpecMessage = true;
    } else this.showNoSpecMessage = false;
  }
  private updateSpecWithFilterSelection() {
    this.filteredSpecItem = this.filterSpecAction(this.specFilter);
    this.specList = this.filteredSpecItem.map(this.toIOption);
  }
  private toIOption(t: any) {
    let Iopt: IOption = {
      label: t.name,
      value: t.referenceId,
    };
    return Iopt;
  }
  private filterSpecAction(item: ISelectedItem[]) {
    return this.allSpecDetails.filter((g) => {
      var att = g.attributes.filter((e) => item.map((g) => g.name).includes(e.attributeName));
      if (att.length != item.length) return false;
      var rowBol = false;
      for (let index = 0; index < att.length; index++) {
        for (let wx = 0; wx < item.length; wx++) {
          if (att[index].attributeValue == item[wx].value) {
            rowBol = true;
            break;
          } else {
            rowBol = false;
          }
        }
        if (!rowBol) return false;
      }
      return rowBol;
    });
  }
  mandatoryItems: string[];
  mandatoryFieldIsMissing: boolean;
  mandatoryFieldIsMissingMsg: string;
  specificationRequest: ISpecificationRequest = new ISpecificationRequest();

  addSpecification() {
    this.spinner.show('loader');
    this.mandatoryFieldIsMissing = false;
    this.mandatoryItems = this.categoryDetails.attributes
      .filter((g) => g.isEditionAttribute == true)
      .map((g) => g.name);
    this.specificationRequest = {
      productReferenceId: this.selectedProduct,
      attributes: this.specFilter.map((t) => {
        let result: ISpecificationAttribute = {
          attributeName: t.name,
          attributeValue: t.value,
        };
        return result;
      }),
    };
    if (this.specificationRequest.attributes.length == 0) {
      this.mandatoryFieldIsMissing = true;
      this.mandatoryFieldIsMissingMsg = 'Please add the product specifications before submit';
      this.spinner.hide('loader');
      return;
    }
    this.mandatoryFieldIsMissingMsg = 'Please make sure you have add all mandatory fields:';
    this.mandatoryItems.forEach((element) => {
      if (!this.specificationRequest.attributes.find((g) => g.attributeName == element)) {
        this.mandatoryFieldIsMissing = true;
        this.mandatoryFieldIsMissingMsg += ' ' + element;
      }
    });
    if (this.mandatoryFieldIsMissing) {
      this.spinner.hide('loader');
      return;
    }
    this.productResources.addSpecification(this.specificationRequest).subscribe((d) => {
      this.spinner.hide('loader');
      this.getSpec();
      this.selectedSpec = d.referenceId;
      this.hideFilter();
      this.snotifyService.success('Specification Added Successfully', {
        position: SnotifyPosition.centerTop,
        timeout: 10000,
      });
    });
    // this.router.navigate(['/NewSpecification', { id: this.selectedProduct }]);
  }
  refresh() {
    this.getSpec();
    this.hideFilter();
    this.selectedSpec = '';
  }
  defaultSelectedItem: { key: string; value: string }[];
  defaultItem(item: IAttributeValue) {
    var result = this.defaultSelectedItem?.find((g) => g.key == item.name);
    return result?.value || '';
  }
  hideFilter() {
    this.showCategoryDetails = false;
    this.showNoSpecMessage = false;
    this.mandatoryFieldIsMissing = false;
    this.specFilter = [];
  }

  specHasSelected() {
    var selectedSpec = this.allSpecDetails?.find((g) => g.referenceId == this.selectedSpec);
    if (selectedSpec) {
      this.defaultSelectedItem = selectedSpec.attributes.map((g) => {
        let tt: { key: string; value: string } = { key: g.attributeName, value: g.attributeValue };
        return tt;
      });
    }
    this.hideFilter();
  }

  copySelectedSpecToClipboard() {
    this.copyToClipboard(this.allSpecDetails?.find((g) => g.referenceId == this.selectedSpec)?.name);
  }
  copyToClipboard(item: string) {
    document.addEventListener('copy', (e: ClipboardEvent) => {
      e.clipboardData.setData('text/plain', item);
      e.preventDefault();
      document.removeEventListener('copy', null);
    });
    document.execCommand('copy');
  }
}
