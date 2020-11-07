import { Component, OnInit, Input, Output, EventEmitter, ViewEncapsulation } from '@angular/core';
import { ICategory, IAttributeValue, ISelectedItem } from '@app/main/models/cartegory.model';
import { IOption } from 'ng-select';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-select-attr',
  templateUrl: './select-attr.component.html',
  styleUrls: ['./select-attr.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class SelectAttrComponent implements OnInit {
  @Input() attributeInfo: IAttributeValue;
  @Input() reset: EventEmitter<any> = new EventEmitter<any>();
  @Input() defaultItem: string;
  @Output() selectedItem = new EventEmitter<ISelectedItem>();
  constructor() { }
  items: any;
  selectedItemField: string;
  ngOnInit(): void {
    this.items = this.attributeInfo.values.map((g) => {
      let Iopt: IOption = {
        label: g,
        value: g
      }
      return Iopt;
    });
    if (this.defaultItem){
      this.selectedItemField = this.defaultItem;
      let item: ISelectedItem = {
        name: this.attributeInfo.name,
        value: this.selectedItemField
      }
      this.selectedItem.emit(item);
    }
    else
      this.selectedItemField = "";

    this.reset.subscribe((d: any) => {
      this.selectedItemField = "";
    });
  }
  select() {
    let item: ISelectedItem = {
      name: this.attributeInfo.name,
      value: this.selectedItemField
    }
    this.selectedItem.emit(item);
  }
}
