import { Component, OnInit, Input } from '@angular/core';
import { ISpecification } from '@app/main/models/specification.model';

@Component({
  selector: '[app-product-spec-row]',
  templateUrl: './product-spec-row.component.html',
  styleUrls: ['./product-spec-row.component.scss']
})
export class ProductSpecRowComponent implements OnInit {
  @Input() value: ISpecification;
  constructor() { }

  ngOnInit(): void {
  }

}
