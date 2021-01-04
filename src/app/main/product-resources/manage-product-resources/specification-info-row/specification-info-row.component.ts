import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { ProductResourcesService } from '../../product-resources.service';
import { ISpecification, ISpecificationAttribute } from '@app/main/models/specification.model';

@Component({
  selector: '[app-specification-info-row]',
  templateUrl: './specification-info-row.component.html',
  styleUrls: ['./specification-info-row.component.scss'],
})
export class SpecificationInfoRowComponent implements OnInit {
  @Input() linkInfo: ISpecification;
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
    this.productResourcesService.deleteSpecification(item).subscribe((g) => {
      this.isDeleted = true;
      this.onDelete.emit(item);
      this.proceesed = false;
    });
  }

  ngOnInit(): void {}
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
  // successStatusCount(status: IInfoDayStatusCount[]) {
  //   var f = status.find((t) => t.status.toLowerCase() == 'success')?.count | 0;
  //   return f;
  // }
}
