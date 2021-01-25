import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { ILinkActivityInfoResponse, IActivityDayStatusCount } from '@app/main/models/productResource.model';
import { Observable, Subject, zip } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ProductResourcesService } from '../../product-resources.service';
import { IReportedLinkActivityInfoResponse } from '@app/main/models/reportedActivityLinks.model';
import { IOrderByCriteria, ISearchCriteria } from '@app/main/models/searchResponse.model';
import { ReportedLinksDurationElements } from '@app/main/models/durationElements';
import { DataTableDirective } from 'angular-datatables';
import { IBrand, ICategory } from '@app/main/models/cartegory.model';
import { IProductResponce } from '@app/main/models/products.model';
import { map } from 'rxjs/operators';
import { IOption } from 'ng-select';
import { ILinksStatus } from '@app/main/models/linksStatus.model';
@Component({
  selector: 'app-urls-status',
  templateUrl: './urls-status.component.html',
  styleUrls: ['./urls-status.component.scss'],
})
export class UrlsStatusComponent implements OnInit, OnDestroy {
  @ViewChild(DataTableDirective, { static: false })
  datatableElement: DataTableDirective;
  selectedCategory: string;
  selectedBrand: string;
  brands: Observable<IBrand[]>;
  categories: Observable<ICategory[]>;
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
    this.productResourcesService.getMobilityIntelUsers().subscribe((e) => {
      this.users = e;
    });
    this.spinner.show('loader');
    this.initiateDatatable();
  }
  searchCriteria: ISearchCriteria = new ISearchCriteria();
  searchResults: ILinksStatus[];

  users: string[];
  selectedCreatedBy: string = 'all';
  selectedProviderName: string = 'all';

  initiateDatatable() {
    const that = this;
    this.dtOptions = {
      ordering: false,
      pageLength: 30,
      responsive: true,
      search: false,
      orderMulti: false,
      searching: false,
      serverSide: true,
      processing: false,
      preDrawCallback: (settings) => {
        settings._iDisplayLength = 30;
      },
      ajax: (dataTablesParameters: any, callback) => {
        this.spinner.show('loader');
        this.checkFilters();

        that.searchCriteria.skip = Number.parseInt(dataTablesParameters.start);
        this.searchCriteria.take = dataTablesParameters.length;
        // this.searchCriteria.dayFilter = this.getToday();
        this.productResourcesService.getLinksStatus$(this.searchCriteria).subscribe((g) => {
          this.spinner.hide('loader');
          this.searchResults = g;
          console.log(this.searchResults);
          this.UiReady = true;
          callback({
            recordsTotal: this.searchResults.length,
            recordsFiltered: this.searchResults.length,
            data: [],
          });
        });
      },
    };
  }

  private checkFilters() {
    if (this.selectedCreatedBy && this.selectedCreatedBy != 'all') {
      this.searchCriteria.userName = this.selectedCreatedBy;
    } else this.searchCriteria.userName = undefined;

    if (this.selectedProviderName && this.selectedProviderName != 'all') {
      this.searchCriteria.providerName = this.selectedProviderName;
    } else this.searchCriteria.providerName = undefined;
  }

  search() {
    this.datatableElement.dtInstance.then((dtInstance: DataTables.Api) => {
      dtInstance.draw();
    });
  }
}
