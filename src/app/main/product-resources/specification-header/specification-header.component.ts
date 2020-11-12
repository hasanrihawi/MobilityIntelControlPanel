import { Component, Input, OnInit } from '@angular/core';
import { ISpecification } from '@app/main/models/specification.model';

@Component({
  selector: 'app-specification-header',
  templateUrl: './specification-header.component.html',
  styleUrls: ['./specification-header.component.scss']
})
export class SpecificationHeaderComponent implements OnInit {
  @Input() specificationDetails: ISpecification;
  constructor() { }

  ngOnInit(): void {

  }

}
