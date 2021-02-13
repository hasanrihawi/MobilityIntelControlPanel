import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { ILinkInfo } from '@app/main/models/productResourceInfo.model';
import { ProductResourcesService } from '../../product-resources.service';
import { ISpecificationAttribute } from '@app/main/models/specification.model';

@Component({
  selector: '[app-link-info-row]',
  templateUrl: './link-info-row.component.html',
  styleUrls: ['./link-info-row.component.scss'],
})
export class LinkInfoRowComponent implements OnInit {
  @Input() linkInfo: ILinkInfo;
  @Input() showProductInfo: boolean;
  @Output() onDelete = new EventEmitter<string>();
  constructor(private productResourcesService: ProductResourcesService) { }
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
    if(this.linkInfo.forceRead && this.linkInfo.lastStatus=="Failed_PriceOutOfRange"){
      this.linkInfo.lastStatus = "Approved";
    }
  }
  showErrorDetails: boolean = false;

  getProductName(name: string) {
    return name.split(':')[0];
  }
  approveLink() {
    console.log(this.linkInfo);
    this.productResourcesService.approveLink(this.linkInfo.referenceId).subscribe(h => {
      this.linkInfo.lastStatus= "Approved"
    });
  }
  showApproveLink() {
    if (this.linkInfo.lastStatus == "Failed_PriceOutOfRange") {
      return true;
    } else
      return false;
  }
  getSpecValues(name: string) {
    return name.split(':')[1];
  }
  convertToLocal(s: string) {
    if (!s) return undefined;
    var date = new Date(Date.parse(s));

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
  // successStatusCount(status: IInfoDayStatusCount[]) {
  //   var f = status.find((t) => t.status.toLowerCase() == 'success')?.count | 0;
  //   return f;
  // }
}
