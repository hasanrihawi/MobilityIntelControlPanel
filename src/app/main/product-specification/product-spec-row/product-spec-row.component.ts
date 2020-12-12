import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { IEdition } from '@app/main/models/editions.model';
import { ILinkActivityInfo } from '@app/main/models/productResource.model';
import { IProduct } from '@app/main/models/products.model';
import { ISpecification, ISpecificationAttribute } from '@app/main/models/specification.model';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';

@Component({
  selector: '[app-product-spec-row]',
  templateUrl: './product-spec-row.component.html',
  styleUrls: ['./product-spec-row.component.scss'],
})
export class ProductSpecRowComponent implements OnInit {
  @Input() value: ISpecification;
  @Output() onDelete = new EventEmitter<string>();

  constructor(private productResourcesService: ProductResourcesService) { }

  ngOnInit(): void {
    // this.getSpecificationLastActivityInfo(this.value.referenceId);
    // this.getEditionInfo(this.value.editionReferenceId);
  }

  SpecificationUrlsActivityInfo: ILinkActivityInfo[];
  SpecificationUrlsActivitySummaryInfo: any[];
  Activityattributes: ISpecificationAttribute[];
  currentEdition: IEdition;

  getEditionByPriority(attributes: ISpecificationAttribute[], state: boolean) {
    return attributes.filter((g) => g.isEditionAttribute == state);
  }
  specificationLastActivityLoading: boolean = false;
  getSpecificationLastActivityInfo() {
    this.specificationLastActivityLoading = true;
    this.productResourcesService.getLinkActivity$(this.value.referenceId).subscribe((resp) => {
      this.SpecificationUrlsActivityInfo = resp.result;
      this.SpecificationUrlsActivitySummaryInfo = [
        {
          Name: 'Total Links',
          Value: resp.result.length,
        },
        {
          Name: 'Last Success',
          Value: resp.result.filter((n: { status: string }) => n.status == 'Success').length,
        },
      ];
      this.specificationLastActivityLoading = false;

    });
  }
  currentEditionLoading:boolean=false
  getEditionInfo() {
    this.currentEditionLoading= true;
    this.productResourcesService.getEditionById$(this.value.editionReferenceId).subscribe((resp) => {
      this.currentEdition = resp;
    this.currentEditionLoading= false;

    });
  }

  isDeleted: boolean = false;
  proceesed: boolean = false;
  deleteSpec(item: any) {
    this.proceesed = true;
    this.productResourcesService.deleteSpecification(item).subscribe((g) => {
      this.isDeleted = true;
      this.onDelete.emit(item);
      this.proceesed = false;
    });
  }
  cancel() { }
}
