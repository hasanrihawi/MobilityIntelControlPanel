import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import {
  ILinkActivityInfoResponse,
  IActivityDayStatusCount,
  ILinkActivityInfo,
} from '@app/main/models/productResource.model';
import { ISpecificationAttribute } from '@app/main/models/specification.model';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';

@Component({
  selector: '[app-link-activity-row]',
  templateUrl: './link-activity-row.component.html',
  styleUrls: ['./link-activity-row.component.scss'],
})
export class LinkActivityRowComponent implements OnInit {
  @Input() linkActivityInfo: ILinkActivityInfo;
  @Input() showProductInfo: boolean;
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

  deleteSpec(item: any) {
    this.proceesed = true;
    this.productResourcesService.deleteLink(item).subscribe((g) => {
      this.isDeleted = true;
      this.onDelete.emit(item);
      this.proceesed = false;
    });
  }

  ngOnInit(): void {
    var success = this.successStatusCount(this.linkActivityInfo.activityDayInfo.activityDayByStatus);
    var successPer = (this.linkActivityInfo.activityDayInfo.count / 100) * 75;
    var warnPer = (this.linkActivityInfo.activityDayInfo.count / 100) * 50;
    if (success >= successPer) this.goodPosition = true;
    else if (success >= warnPer) this.warnPosition = true;
    else this.dangPosition = true;
  }
  showErrorDetails: boolean = false;

  getProductName(name: string) {
    return name.split(':')[0];
  }
  getSpecValues(name: string) {
    return name.split(':')[1];
  }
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
  successStatusCount(status: IActivityDayStatusCount[]) {
    var f = status.find((t) => t.status.toLowerCase() == 'success')?.count | 0;
    return f;
  }
  reportLinkCommand(linkId: string) {
    this.productResourcesService.sendLinkReport(linkId).subscribe((d) => {
      this.linkActivityInfo.isReported = true;
      this.linkActivityInfo.reportDate = new Date().toISOString();
    });
  }
}
