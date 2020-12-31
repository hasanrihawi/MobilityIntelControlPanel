import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { Subject } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ProductResourcesService } from '../../product-resources.service';
import { ISearchCriteria } from '@app/main/models/searchResponse.model';
import { ReportedLinksDurationElements } from '@app/main/models/durationElements';
import { DataTableDirective } from 'angular-datatables';
import { ILinkInfoResponse } from '@app/main/models/productResourceInfo.model';
@Component({
  selector: 'app-manuallyreported-urls',
  templateUrl: './manuallyreported-urls.component.html',
  styleUrls: ['./manuallyreported-urls.component.scss'],
})
export class ManuallyReportedUrlsComponent implements OnInit, OnDestroy {
  @ViewChild(DataTableDirective, { static: false })
  datatableElement: DataTableDirective;
  constructor(
    private productResourcesService: ProductResourcesService,
    private modalService: NgbModal,
    private route: ActivatedRoute,
    private spinner: NgxSpinnerService
  ) {}
  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }
  UiReady: boolean = false;

  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<void> = new Subject<void>();
  ngOnInit(): void {
    this.spinner.show();
    this.initiateDatatable();
  }
  searchCriteria: ISearchCriteria = new ISearchCriteria();
  searchResults: ILinkInfoResponse;
  duration: any = ReportedLinksDurationElements;
  selectDuration() {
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

        that.searchCriteria.skip = Number.parseInt(dataTablesParameters.start);
        this.searchCriteria.take = dataTablesParameters.length;
        this.productResourcesService.getManuallyReportedLinks$(this.searchCriteria).subscribe((g) => {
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
