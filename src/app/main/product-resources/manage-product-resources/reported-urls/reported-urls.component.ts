import { Component, OnInit, OnDestroy } from '@angular/core';
import { ILinkActivityInfoResponse, IActivityDayStatusCount } from '@app/main/models/productResource.model';
import { Subject } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ProductResourcesService } from '../../product-resources.service';
@Component({
  selector: 'app-reported-urls',
  templateUrl: './reported-urls.component.html',
  styleUrls: ['./reported-urls.component.scss']
})
export class ReportedUrlsComponent implements OnInit, OnDestroy {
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
   
    this.productResourcesService.getLinkActivity$("dd").subscribe((resp) => {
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
