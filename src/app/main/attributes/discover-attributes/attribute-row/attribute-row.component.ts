import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { IAttribute } from '@app/main/models/attribute.model';
import { ISpecificationAttribute } from '@app/main/models/specification.model';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';

@Component({
  selector: '[app-attribute-row]',
  templateUrl: './attribute-row.component.html',
  styleUrls: ['./attribute-row.component.scss'],
})
export class AttributeRowComponent implements OnInit {
  @Input() attributeItem: IAttribute;
  @Output() onDelete = new EventEmitter<string>();
  constructor(private productResourcesService: ProductResourcesService) {}
  goodPosition: boolean = false;
  warnPosition: boolean = false;
  dangPosition: boolean = false;
  getEditionByPriority(attributes: ISpecificationAttribute[], state: boolean) {
    return attributes.filter((g) => g.isEditionAttribute == state);
  }
  isDeleted: boolean = false;
  proceesed: boolean = false;

  editValues(referenceId: any) {
    // this.proceesed = true;
    // this.productResourcesService.deleteLink(item).subscribe((g) => {
    //   this.isDeleted = true;
    //   this.onDelete.emit(item);
    //   this.proceesed = false;
    // });
  }

  ngOnInit(): void {
    // var success = this.successStatusCount(this.linkActivityInfo.activityDayInfo.activityDayByStatus);
    // var successPer = (this.linkActivityInfo.activityDayInfo.count / 100) * 75;
    // var warnPer = (this.linkActivityInfo.activityDayInfo.count / 100) * 50;
    // if (success >= successPer) this.goodPosition = true;
    // else if (success >= warnPer) this.warnPosition = true;
    // else this.dangPosition = true;
  }
  showErrorDetails: boolean = false;

  convertToLocal(s: Date) {
    var date = new Date(Date.parse(s.toString()));

    // var date = Date.parse(time);
    // // return new Date(date.getTime() - date.getTimezoneOffset() * 60000);
    // return new Date(date).toString();
    var now_utc = Date.UTC(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      date.getHours(),
      date.getMinutes(),
      date.getSeconds()
    );

    return new Date(now_utc);
  }
}
