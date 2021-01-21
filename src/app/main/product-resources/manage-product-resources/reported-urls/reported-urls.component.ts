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
@Component({
  selector: 'app-reported-urls',
  templateUrl: './reported-urls.component.html',
  styleUrls: ['./reported-urls.component.scss'],
})
export class ReportedUrlsComponent implements OnInit, OnDestroy {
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
  ) { }
  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }
  UiReady: boolean = false;

  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<void> = new Subject<void>();
  selectedLinkId: string;
  ngOnInit(): void {
    this.categories = this.productResourcesService.getCategories$();
    this.brands = this.productResourcesService.getBrands$();
    // zip(this.categories, this.brands).subscribe(
    //   res=> this.spinner.hide('loader'), // result is an array with the responses [respA, respB]
    // );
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
  selectedProduct: string;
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
      ordering: true,
      columnDefs: [{
        orderable: false,
        targets: 3
      },
      {
        orderable: false,
        targets: 5
      },
      {
        orderable: false,
        targets: 6
      },
      {
        orderable: false,
        targets: 4
      }, {
        orderable: false,
        targets: 8
      }, {
        orderable: false,
        targets: 9
      },
      {
        orderable: false,
        targets: 10
      },
      {
        orderable: false,
        targets: 11
      },

      ],
      pageLength: 500,
      responsive: true,
      search: false,
      orderMulti: false,
      searching: false,
      serverSide: true,
      processing: false,
      preDrawCallback: (settings) => {
        settings._iDisplayLength = 500;
      },
      ajax: (dataTablesParameters: any, callback) => {
        this.spinner.show();
        this.checkFilters();
        this.checkSorting(dataTablesParameters);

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
  private checkSorting(dataTablesParameters: any) {
    console.log(dataTablesParameters);
    if (dataTablesParameters.order[0].column == 0) {
      return;
    }
    this.searchCriteria.orderByCriteria = new IOrderByCriteria();
    this.searchCriteria.orderByCriteria.sortType = dataTablesParameters.order[0].dir;
    if (dataTablesParameters.order[0].column == 1) {
      this.searchCriteria.orderByCriteria.keyword = 'ProductName';
    }
    if (dataTablesParameters.order[0].column == 2) {
      this.searchCriteria.orderByCriteria.keyword = 'SpecificationName';
    }
    if (dataTablesParameters.order[0].column == 7) {
      this.searchCriteria.orderByCriteria.keyword = 'CreatedDate';
    }
  }
  private checkFilters() {
    if (this.selectedCreatedBy && this.selectedCreatedBy != "all") {
      this.searchCriteria.userName = this.selectedCreatedBy;
    }
    else
      this.searchCriteria.userName = undefined;
    if (this.selectedActivityStatus && this.selectedActivityStatus != "all") {
      this.searchCriteria.linkActivityStatusEnum = this.selectedActivityStatus;
    }
    else
      this.searchCriteria.linkActivityStatusEnum = undefined;

    if (this.selectedProviderName && this.selectedProviderName != "all") {
      this.searchCriteria.providerName = this.selectedProviderName;
    }
    else
      this.searchCriteria.providerName = undefined;

    if (this.selectedCategory && this.selectedCategory != "all") {
      this.searchCriteria.categoryNames = [this.selectedCategory];
    }
    else
      this.searchCriteria.categoryNames = undefined;

    if (this.selectedBrand && this.selectedBrand != "all") {
      this.searchCriteria.brandNames = [this.selectedBrand];
    }
    else
      this.searchCriteria.brandNames = undefined;

    if (this.selectedProduct) {
      this.searchCriteria.productName = this.selectedProduct;
    }
    else
      this.searchCriteria.productName = undefined;
  }

  getProducts() {
    if (this.selectedBrand && this.selectedCategory && this.selectedCategory != "all" && this.selectedBrand != "all") {
      this.spinner.show('loader');
      this.productResourcesService.getProduct$({
        brandNames: [this.selectedBrand],
        categoryNames: [this.selectedCategory],
        take: 99999,
        skip: 0
      }).pipe(
        map((body: IProductResponce) => {
          return body.result.map(g => {
            let Iopt: IOption = {
              label: g.name,
              value: g.name
            }
            return Iopt;
          })
        }
        )
      ).subscribe(g => {
        this.productList = g;
        this.spinner.hide('loader');
      });
    } else {
      this.productList = null;
      this.selectedProduct = undefined;
    }
  }
  productList: any;

  search() {
    this.datatableElement.dtInstance.then((dtInstance: DataTables.Api) => {
      dtInstance.draw();
    });
  }
}
