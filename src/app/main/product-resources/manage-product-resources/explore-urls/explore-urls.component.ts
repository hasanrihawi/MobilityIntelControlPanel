import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { Observable, Subject, zip } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ProductResourcesService } from '../../product-resources.service';
import { IOrderByCriteria, ISearchCriteria } from '@app/main/models/searchResponse.model';
import { ReportedLinksDurationElements } from '@app/main/models/durationElements';
import { DataTableDirective } from 'angular-datatables';
import { ILinkInfo, ILinkInfoResponse } from '@app/main/models/productResourceInfo.model';
import { IBrand, ICategory } from '@app/main/models/cartegory.model';
import { IProductResponce } from '@app/main/models/products.model';
import { map } from 'rxjs/operators';
import { IOption } from 'ng-select';
@Component({
  selector: 'app-explore-urls',
  templateUrl: './explore-urls.component.html',
  styleUrls: ['./explore-urls.component.scss'],
})
export class ExploreUrlsComponent implements OnInit, OnDestroy {
  @ViewChild(DataTableDirective, { static: false })
  datatableElement: DataTableDirective;
  selectedCategory: string;
  selectedBrand: string;
  selectedActivityStatus: string;
  brands: Observable<IBrand[]>;
  categories: Observable<ICategory[]>;
  constructor(
    private productResourcesService: ProductResourcesService,
    private modalService: NgbModal,
    private route: ActivatedRoute,
    private spinner: NgxSpinnerService,
    private router: Router
  ) {}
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
    this.productResourcesService.getMobilityIntelUsers().subscribe((e) => {
      this.users = e;
    });
    this.selectedLinkId = this.route.snapshot.paramMap.get('linkId');
    if (this.selectedLinkId) {
      this.searchCriteria.linkReferenceId = this.selectedLinkId;
    }
    this.route.queryParamMap.subscribe((params) => {
      if (params.has('category')) {
        this.selectedCategory = params.get('category');
      }
      if (params.has('brand')) {
        this.selectedBrand = params.get('brand');
      }
      if (params.has('product')) {
        this.selectedProduct = params.get('product');
      }
      if (params.has('createdBy')) {
        this.selectedCreatedBy = params.get('createdBy');
      }
      if (params.has('providerName')) {
        this.selectedProviderName = params.get('providerName');
      }
      if (params.has('activityStatus')) {
        this.selectedActivityStatus = params.get('activityStatus');
      }
    });

    this.spinner.show();
    this.initiateDatatable();
  }
  searchCriteria: ISearchCriteria = new ISearchCriteria();
  searchResults: ILinkInfo[];
  users: string[];
  selectedProduct: string;
  selectedCreatedBy: string;
  selectedProviderName: string;
  duration: any = ReportedLinksDurationElements;
  selectDuration() {
    this.search();
  }
  initiateDatatable() {
    const that = this;
    this.dtOptions = {
      ordering: true,
      columnDefs: [
        {
          orderable: false,
          targets: 3,
        },
        {
          orderable: false,
          targets: 4,
        },
        {
          orderable: false,
          targets: 5,
        },
        {
          orderable: false,
          targets: 7,
        },
        {
          orderable: false,
          targets: 8,
        },
        {
          orderable: false,
          targets: 9,
        },
      ],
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
        console.log(dataTablesParameters);
        this.spinner.show();
        this.checkFilters();
        this.checkSorting(dataTablesParameters);

        that.searchCriteria.skip = Number.parseInt(dataTablesParameters.start);
        this.searchCriteria.take = dataTablesParameters.length;
        this.productResourcesService.getLinks$(this.searchCriteria).subscribe((g) => {
          this.searchResults = g.result;
          console.log('gggggggg', g);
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
    if (dataTablesParameters.order[0].column == 6) {
      this.searchCriteria.orderByCriteria.keyword = 'CreatedDate';
    }
  }
  queryParams: any = {};
  updateQueryParameters(param: any) {
    // changes the route without moving from the current view or
    // triggering a navigation event,
    this.router.navigate([], {
      queryParams: param,
      // preserve the existing query params in the route
    });
  }
  private checkFilters() {
    if (this.selectedCreatedBy && this.selectedCreatedBy != 'all') {
      this.searchCriteria.userName = this.selectedCreatedBy;
      this.queryParams.createdBy = this.selectedCreatedBy;
    } else {
      this.searchCriteria.userName = undefined;
      this.queryParams.createdBy = 'all';
    }
    if (this.selectedActivityStatus && this.selectedActivityStatus != 'all') {
      this.searchCriteria.linkActivityStatusEnum = this.selectedActivityStatus;
      this.queryParams.activityStatus = this.selectedActivityStatus;
    } else {
      this.searchCriteria.linkActivityStatusEnum = undefined;
      this.queryParams.activityStatus = 'all';
    }

    if (this.selectedProviderName && this.selectedProviderName != 'all') {
      this.searchCriteria.providerName = this.selectedProviderName;
      this.queryParams.providerName = this.selectedProviderName;
    } else {
      this.searchCriteria.providerName = undefined;
      this.queryParams.providerName = 'all';
    }

    if (this.selectedCategory && this.selectedCategory != 'all') {
      this.searchCriteria.categoryNames = [this.selectedCategory];
      this.queryParams.category = this.selectedCategory;
    } else {
      this.searchCriteria.categoryNames = undefined;
      this.queryParams.category = 'all';
    }

    if (this.selectedBrand && this.selectedBrand != 'all') {
      this.searchCriteria.brandNames = [this.selectedBrand];
      this.queryParams.brand = this.selectedBrand;
    } else {
      this.searchCriteria.brandNames = undefined;
      this.queryParams.brand = 'all';
    }

    if (this.selectedProduct) {
      this.searchCriteria.productName = this.selectedProduct;
      this.queryParams.productName = this.selectedProduct;
    } else {
      this.searchCriteria.productName = undefined;
      this.queryParams.productName = 'all';
    }

    this.updateQueryParameters(this.queryParams);
  }

  getProducts() {
    if (this.selectedBrand && this.selectedCategory && this.selectedCategory != 'all' && this.selectedBrand != 'all') {
      this.spinner.show('loader');
      this.productResourcesService
        .getProduct$({
          brandNames: [this.selectedBrand],
          categoryNames: [this.selectedCategory],
          take: 99999,
          skip: 0,
        })
        .pipe(
          map((body: IProductResponce) => {
            return body.result.map((g) => {
              let Iopt: IOption = {
                label: g.name,
                value: g.name,
              };
              return Iopt;
            });
          })
        )
        .subscribe((g) => {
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
