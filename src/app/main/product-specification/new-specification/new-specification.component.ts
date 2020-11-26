import { Component, OnInit, EventEmitter } from '@angular/core';
import { ISelectedItem, ICategory } from '@app/main/models/cartegory.model';
import { ISpecificationRequest } from '@app/main/models/specification.model';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { IProduct } from '@app/main/models/products.model';
import { SnotifyPosition, SnotifyService } from 'ng-snotify';

@Component({
  selector: 'app-new-specification',
  templateUrl: './new-specification.component.html',
  styleUrls: ['./new-specification.component.scss'],
})
export class NewSpecificationComponent implements OnInit {
  constructor(
    private productResourcesService: ProductResourcesService,
    private route: ActivatedRoute,
    private router: Router,
    private snotifyService: SnotifyService,
    private spinner: NgxSpinnerService
  ) {
    this.productId = this.route.snapshot.paramMap.get('id');
    this.specificationRequest = { attributes: [], productReferenceId: this.productId };
  }
  productId: string;
  specificationRequest: ISpecificationRequest = new ISpecificationRequest();
  productInfo: IProduct = new IProduct();
  mandatoryItems: string[];
  selectedItem(item: ISelectedItem) {
    this.specificationRequest.attributes = this.specificationRequest.attributes.filter(
      (g) => g.attributeName != item.name
    );
    this.specificationRequest.attributes.push({
      attributeName: item.name,
      attributeValue: item.value,
    });
  }

  categoryItems: ICategory = {
    attributes: [],
    name: '',
    referenceId: '',
  };

  mandatoryFieldIsMissingMsg: string;
  mandatoryFieldIsMissing: boolean = false;
  submit() {
    this.mandatoryFieldIsMissing = false;
    if (this.specificationRequest.attributes.length == 0) {
      this.mandatoryFieldIsMissing = true;
      this.mandatoryFieldIsMissingMsg = 'Please add the product specifications before submit';
      return;
    }
    this.mandatoryFieldIsMissingMsg = 'Please make sure you have add all mandatory fields:';
    this.mandatoryItems.forEach((element) => {
      if (!this.specificationRequest.attributes.find((g) => g.attributeName == element)) {
        this.mandatoryFieldIsMissing = true;
        this.mandatoryFieldIsMissingMsg += ' ' + element;
      }
    });
    if (this.mandatoryFieldIsMissing) return;
    this.spinner.show();
    this.productResourcesService.addSpecification(this.specificationRequest).subscribe((d) => {
      this.spinner.hide();
      this.snotifyService.success('Specification Added Successfully', {
        position: SnotifyPosition.centerTop,
        timeout: 3000,
      });
      if (this.addMore) {
        this.resetComponents();
      } else this.router.navigate(['/DiscoverSpecificationResources', { id: d.referenceId }]);
    });
  }

  reset: EventEmitter<any> = new EventEmitter<any>();
  resetComponents() {
    this.reset.emit(true);
    this.specificationRequest.attributes = [];
  }
  addMore: boolean = false;
  ngOnInit(): void {
    this.spinner.show();
    this.productResourcesService.getProductById$(this.productId).subscribe((g) => {
      this.productInfo = g;
      this.productResourcesService.getCategoriesByName$(this.productInfo.categoryName).subscribe((f) => {
        this.categoryItems = f;
        this.mandatoryItems = f.attributes.filter((g) => g.isEditionAttribute == true).map((g) => g.name);
        this.spinner.hide();
      });
    });
  }
}
