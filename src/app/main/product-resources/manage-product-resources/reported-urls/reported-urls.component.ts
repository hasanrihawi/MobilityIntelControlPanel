import { Component, OnInit, OnDestroy } from '@angular/core';
import { ILinkActivityInfoResponse, IActivityDayStatusCount } from '@app/main/models/productResource.model';
import { Subject } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ProductResourcesService } from '../../product-resources.service';
import { IReportedLinkActivityInfoResponse } from '@app/main/models/reportedActivityLinks.model';
import { ISearchCriteria } from '@app/main/models/searchResponse.model';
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
    // this.productResourcesService.getReportedLinkActivity$().subscribe(resp => {
    //   this.searchResults = resp;
    //   this.dtTrigger.next();
    //   this.spinner.hide();
    //   // this.spinner.hide('searchArea');
    // });
  }
  searchCriteria: ISearchCriteria = new ISearchCriteria();
  searchResults: IReportedLinkActivityInfoResponse;
  getToday() {
    var dateToSend = new Date();
    var json = JSON.stringify(dateToSend.toUTCString());
    return JSON.parse(json);
  }
  initiateDatatable() {
    const that = this;
    this.dtOptions = {
      ordering: false,
      pageLength: 30,
      responsive: true,
      search: false,
      searching: false,
      serverSide: true,
      processing: false,
      preDrawCallback: (settings) => {
        settings._iDisplayLength = 30;
      },
      ajax: (dataTablesParameters: any, callback) => {
        this.spinner.show();
        that.searchCriteria.skip = Number.parseInt(dataTablesParameters.start);
        this.searchCriteria.take = dataTablesParameters.length;
        this.searchCriteria.dayFilter = this.getToday();
        this.productResourcesService.getLinksActivity$(this.searchCriteria).subscribe(g => {
          this.searchResults = g.result;
          this.spinner.hide();
          callback({
            recordsTotal: g.totalCount,
            recordsFiltered: g.totalCount,
            data: [],
          });
        })
      },
    };
  }
}
