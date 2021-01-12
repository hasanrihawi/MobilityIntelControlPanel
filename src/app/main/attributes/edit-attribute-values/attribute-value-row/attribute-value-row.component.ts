import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { IAttribute, IAttributeValueItem } from '@app/main/models/attribute.model';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';

@Component({
  selector: '[app-attribute-value-row]',
  templateUrl: './attribute-value-row.component.html',
  styleUrls: ['./attribute-value-row.component.scss'],
})
export class AttributeValueRowComponent implements OnInit {
  @Input() value: IAttributeValueItem;
  @Output() onDelete = new EventEmitter<string>();

  constructor(private productResourcesService: ProductResourcesService) {}

  ngOnInit(): void {
    // this.getSpecificationLastActivityInfo(this.value.referenceId);
    // this.getEditionInfo(this.value.editionReferenceId);
  }

  currentEditionLoading: boolean = false;
  isDeleted: boolean = false;
  proceesed: boolean = false;

  deleteAttributeValue(item: any) {
    this.proceesed = true;
    this.productResourcesService.deleteAttributeValue(item).subscribe((g) => {
      this.isDeleted = true;
      this.onDelete.emit(item);
      this.proceesed = false;
    });
  }
  cancel() {}
}
