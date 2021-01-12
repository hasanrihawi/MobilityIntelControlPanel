import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { IAttribute, IAttributeValueItem } from '@app/main/models/attribute.model';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';
import { SnotifyPosition, SnotifyService } from 'ng-snotify';

@Component({
  selector: '[app-attribute-value-row]',
  templateUrl: './attribute-value-row.component.html',
  styleUrls: ['./attribute-value-row.component.scss'],
})
export class AttributeValueRowComponent implements OnInit {
  @Input() value: IAttributeValueItem;
  @Output() onDelete = new EventEmitter<string>();

  constructor(private productResourcesService: ProductResourcesService, private snotifyService: SnotifyService) {}

  ngOnInit(): void {
    // this.getSpecificationLastActivityInfo(this.value.referenceId);
    // this.getEditionInfo(this.value.editionReferenceId);
  }

  currentEditionLoading: boolean = false;
  isDeleted: boolean = false;
  proceesed: boolean = false;

  deleteAttributeValue(item: any) {
    this.proceesed = true;
    this.productResourcesService.deleteAttributeValue(item).subscribe(
      (g) => {
        this.isDeleted = true;
        this.onDelete.emit(item);
        this.proceesed = false;
      },
      (error) => {
        this.proceesed = false;
        this.snotifyService.error("Value can't be deleted, Since it's already in use by the system!", {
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
        });
      }
    );
  }
  cancel() {}
}
