import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { ILinkActivityInfoResponse, IActivityDayStatusCount } from '@app/main/models/productResource.model';
import { Subject } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ProductResourcesService } from '../../product-resources.service';
import { IReportedLinkActivityInfoResponse } from '@app/main/models/reportedActivityLinks.model';
import { ISearchCriteria } from '@app/main/models/searchResponse.model';
import { ReportedLinksDurationElements } from '@app/main/models/durationElements';
import { DataTableDirective } from 'angular-datatables';
@Component({
  selector: 'app-reported-urls',
  templateUrl: './reported-urls.component.html',
  styleUrls: ['./reported-urls.component.scss'],
})
export class ReportedUrlsComponent implements OnInit, OnDestroy {
  @ViewChild(DataTableDirective, { static: false })
  datatableElement: DataTableDirective;
  constructor(
    private productResourcesService: ProductResourcesService,
    private modalService: NgbModal,
    private route: ActivatedRoute,
    private spinner: NgxSpinnerService
  ) { }
  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }
  UiReady: boolean = false;

  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<void> = new Subject<void>();
  selectedLinkId: string;
  ngOnInit(): void {
    this.productResourcesService.getMobilityIntelUsers().subscribe(e => {
      this.users = e;
    });
    this.selectedLinkId = this.route.snapshot.paramMap.get('linkId');
    if (this.selectedLinkId) {
      this.searchCriteria.linkReferenceId = this.selectedLinkId;
    }

    this.selectedDuration = 'TwoHours';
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
  // getToday() {
  //   var dateToSend = new Date();
  //   var json = JSON.stringify(dateToSend.toUTCString());
  //   return JSON.parse(json);
  // }
  users: string[];
  selectedDuration: string;
  selectedCreatedBy: string;
  selectedProviderName: string;
  selectedActivityStatus: string;
  duration: any = ReportedLinksDurationElements;
  selectDuration() {
    console.log(this.selectedDuration);
    this.searchCriteria.timeFrameEnum = this.selectedDuration;
    this.search();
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
        if (this.selectedCreatedBy && this.selectedCreatedBy != "all") {
          this.searchCriteria.userName = this.selectedCreatedBy;
        } else
          this.searchCriteria.userName = undefined;
        if (this.selectedActivityStatus && this.selectedActivityStatus != "all") {
          this.searchCriteria.linkActivityStatusEnum = this.selectedActivityStatus;
        } else
          this.searchCriteria.linkActivityStatusEnum = undefined;

        if (this.selectedProviderName && this.selectedProviderName != "all") {
          this.searchCriteria.providerName = this.selectedProviderName;
        } else
          this.searchCriteria.providerName = undefined;

        that.searchCriteria.skip = Number.parseInt(dataTablesParameters.start);
        this.searchCriteria.take = dataTablesParameters.length;
        // this.searchCriteria.dayFilter = this.getToday();
        this.productResourcesService.getLinksActivity$(this.searchCriteria).subscribe((g) => {
          this.searchResults = g.result;
          this.spinner.hide();
          this.UiReady = true;
          callback({
            recordsTotal: g.totalCount,
            recordsFiltered: g.totalCount,
            data: [],
          });
        });
      },
    };
  }

  search() {
    this.datatableElement.dtInstance.then((dtInstance: DataTables.Api) => {
      dtInstance.draw();
    });
  }
}
