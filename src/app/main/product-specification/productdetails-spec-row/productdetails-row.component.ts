import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { IEdition } from '@app/main/models/editions.model';
import { ILinkActivityInfo } from '@app/main/models/productResource.model';
import { IProduct, ISpecificationDetailsItem } from '@app/main/models/products.model';
import { ISpecification, ISpecificationAttribute } from '@app/main/models/specification.model';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';

@Component({
  selector: '[app-productdetails-row]',
  templateUrl: './productdetails-row.component.html',
})
export class ProductdetailsRowComponent implements OnInit {
  @Input() value: ISpecificationDetailsItem;
  @Output() onDelete = new EventEmitter<string>();

  constructor(private productResourcesService: ProductResourcesService) {}

  ngOnInit(): void {
    if (this.value.successLinksCount == 0) this.successRatio = 10;
    else this.successRatio = (this.value.successLinksCount * 100) / this.value.linksCount;

    // this.getSpecificationLastActivityInfo(this.value.referenceId);
    // this.getEditionInfo(this.value.editionReferenceId);
  }

  getProgressValue() {}

  deleteSpec(item: any) {
    this.proceesed = true;
    this.productResourcesService.deleteSpecification(item).subscribe((g) => {
      this.isDeleted = true;
      this.onDelete.emit(item);
      this.proceesed = false;
    });
  }

  currentEdition: IEdition;
  successRatio: number;

  getEditionByPriority(attributes: ISpecificationAttribute[], state: boolean) {
    return attributes.filter((g) => g.isEditionAttribute == state);
  }
  specificationLastActivityLoading: boolean = false;

  isDeleted: boolean = false;
  proceesed: boolean = false;

  cancel() {}
}
