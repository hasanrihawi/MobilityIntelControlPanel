import { Component, OnInit, OnDestroy } from '@angular/core';
import { ILinkActivityInfoResponse, IActivityDayStatusCount } from '@app/main/models/productResource.model';
import { ProductResourcesService } from '../product-resources.service';
import { Subject } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-discover-specification-resources',
  templateUrl: './discover-specification-resources.component.html',
  styleUrls: ['./discover-specification-resources.component.scss']
})
export class DiscoverSpecificationResourcesComponent implements OnInit, OnDestroy {
  constructor(private productResourcesService: ProductResourcesService, private modalService: NgbModal, private route: ActivatedRoute,
    private spinner: NgxSpinnerService) { }
  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }
  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<void> = new Subject<void>();
  ngOnInit(): void {
    this.spinner.show();
    this.initiateDatatable();
    var specId = this.route.snapshot.paramMap.get('id');
    if (!specId) {
      return // do action here
    }
    this.productResourcesService.getLinkActivity$(specId).subscribe((resp) => {
      this.searchResults = resp;
      this.dtTrigger.next();
      this.spinner.hide();
      // this.spinner.hide('searchArea');
    });
  }

  searchResults: ILinkActivityInfoResponse[];
  initiateDatatable() {
    const that = this;
    this.dtOptions = {
      ordering: false,
      pageLength: 20,
      responsive: true,
      search: true,
      searching: true,
      serverSide: false,
      processing: false,
    };
  }
}
