import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { Observable } from 'rxjs';
import { IAttribute } from '@app/main/models/attribute.model';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';

@Component({
  selector: 'app-attribute-name-header',
  templateUrl: './attribute-name-header.component.html',
})
export class attributeNameHeaderComponent implements OnInit {
  @Input() attributeId: string;
  @Input() attributeData: IAttribute;
  @Output() attributeInfo = new EventEmitter<IAttribute>();

  constructor(private productResourcesService: ProductResourcesService) {}
  ngOnInit(): void {
    if (this.attributeId)
      this.productResourcesService.getAttributeById$(this.attributeId).subscribe((g) => {
        this.attribute = g;
        this.attributeInfo.emit(this.attribute);
      });
    else {
      this.attribute = this.attributeData;
    }
  }
  attribute: IAttribute = new IAttribute();
}
