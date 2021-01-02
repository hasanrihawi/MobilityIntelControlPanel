import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { Observable, Subject, zip } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ProductResourcesService } from '../../product-resources.service';
import { IOrderByCriteria, ISearchCriteria } from '@app/main/models/searchResponse.model';
import { ReportedLinksDurationElements } from '@app/main/models/durationElements';
import { DataTableDirective } from 'angular-datatables';
import { ILinkInfoResponse } from '@app/main/models/productResourceInfo.model';
import { IBrand, ICategory } from '@app/main/models/cartegory.model';
import { IProductResponce } from '@app/main/models/products.model';
import { map } from 'rxjs/operators';
import { IOption } from 'ng-select';
@Component({
  selector: 'app-specifications-monitoring',
  templateUrl: './specifications-monitoring.component.html',
  styleUrls: ['./specifications-monitoring.component.scss'],
})
export class SpecificationsMonitoringComponent implements OnInit, OnDestroy {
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

    this.spinner.show();
    this.initiateDatatable();
  }
  searchCriteria: ISearchCriteria = new ISearchCriteria();
  searchResults: ILinkInfoResponse;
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
          // console.log(this.searchResults);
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
  private checkFilters() {
    if (this.selectedCreatedBy && this.selectedCreatedBy != 'all') {
      this.searchCriteria.userName = this.selectedCreatedBy;
    } else this.searchCriteria.userName = undefined;

    this.searchCriteria.linkActivityStatusEnum = undefined;

    if (this.selectedProviderName && this.selectedProviderName != 'all') {
      this.searchCriteria.providerName = this.selectedProviderName;
    } else this.searchCriteria.providerName = undefined;
    if (this.selectedCategory && this.selectedCategory != 'all') {
      this.searchCriteria.categoryNames = [this.selectedCategory];
    } else this.searchCriteria.categoryNames = undefined;
    if (this.selectedBrand && this.selectedBrand != 'all') {
      this.searchCriteria.brandNames = [this.selectedBrand];
    } else this.searchCriteria.brandNames = undefined;
    if (this.selectedProduct) {
      this.searchCriteria.productName = this.selectedProduct;
    } else this.searchCriteria.productName = undefined;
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
