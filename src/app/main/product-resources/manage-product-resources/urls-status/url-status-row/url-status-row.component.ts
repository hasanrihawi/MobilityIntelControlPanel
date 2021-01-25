import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { ILinksStatus } from '@app/main/models/linksStatus.model';
import { ILinkActivityInfo } from '@app/main/models/productResource.model';

@Component({
  selector: '[app-url-status-row]',
  templateUrl: './url-status-row.component.html',
  styleUrls: ['./url-status-row.component.scss'],
})
export class UrlStatusRowComponent implements OnInit {
  @Input() linksStatus: ILinksStatus;
  constructor() {}

  isDeleted: boolean = false;
  proceesed: boolean = false;

  ngOnInit(): void {}
}
