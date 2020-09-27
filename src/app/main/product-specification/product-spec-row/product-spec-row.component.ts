import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ISpecification, ISpecificationAttribute } from '@app/main/models/specification.model';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';

@Component({
  selector: '[app-product-spec-row]',
  templateUrl: './product-spec-row.component.html',
  styleUrls: ['./product-spec-row.component.scss']
})
export class ProductSpecRowComponent implements OnInit {
  @Input() value: ISpecification;
  @Output() onDelete = new EventEmitter<string>();


  constructor(private productResourcesService: ProductResourcesService) { }

  ngOnInit(): void {
  }
  getEditionByPriority(attributes: ISpecificationAttribute[], state: boolean) {
    return attributes.filter(g => g.isEditionAttribute == state);
  }
  isDeleted: boolean = false;
  proceesed: boolean = false;
  deleteSpec(item: any) {
    this.proceesed = true;
    this.productResourcesService.deleteSpecification(item).subscribe(g => {
      this.isDeleted = true;
      this.onDelete.emit(item);
      this.proceesed = false;
    });
  }
  cancel() { }
}
