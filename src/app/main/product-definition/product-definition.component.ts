import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { ILinkActivityInfoResponse, IActivityDayStatusCount } from '@app/main/models/productResource.model';
import { Subject, Observable } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ProductResourcesService } from '../product-resources/product-resources.service';
import { IBrand, ICategory } from '../models/cartegory.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { zip } from 'rxjs';
import { IProduct } from '../models/products.model';
import { IOption } from 'ng-select';
import { map } from 'rxjs/operators';
import { DataTableDirective } from 'angular-datatables';
import { ISearchCriteria } from '../models/searchResponse.model';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { Location } from '@angular/common';
@Component({
  selector: 'app-product-definition',
  templateUrl: './product-definition.component.html',
  styleUrls: ['./product-definition.component.scss'],
})
export class ProductDefinitionComponent implements OnInit, OnDestroy {
  constructor(
    private productResourcesService: ProductResourcesService,
    private modalService: NgbModal,
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private spinner: NgxSpinnerService
  ) {}
  @ViewChild(DataTableDirective, { static: false })
  datatableElement: DataTableDirective;
  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }
  selectedCategory: string;
  selectedBrand: string;
  categories: Observable<ICategory[]>;
  brands: Observable<IBrand[]>;
  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<any> = new Subject<any>();
  ngOnInit(): void {
    // this.spinner.show();
    this.categories = this.productResourcesService.getCategories$();
    this.brands = this.productResourcesService.getBrands$();
    this.route.queryParamMap.subscribe((params) => {
      if (params.has('category') && params.has('brand')) {
        this.selectedBrand = params.get('brand');
        this.selectedCategory = params.get('category');
      } else if (params.has('product')) {
        this.searchCriteria.productName = params.get('product');
      } else {
        this.selectedBrand = 'APPLE';
        this.selectedCategory = 'Phone';
      }
      this.initiateDatatable();
    });

    // this.productResourcesService.getProduct$({
    //   brandNames:[""],
    //   categoryNames:[""]
    // }).subscribe((resp) => {
    //   this.searchResults = resp;
    //   this.dtTrigger.next();
    //   // this.spinner.hide();
    // });
    // zip(this.categories, this.brands).subscribe(
    //   result => {
    //     this.spinner.hide();

    //   }, // result is an array with the responses [respA, respB]
    // );
  }
  onDeleteProduct(product: IProduct) {
    this.searchResults = this.searchResults.filter((r) => r.referenceId != product.referenceId);
  }
  getProducts() {
    if (this.selectedBrand && this.selectedCategory) {
      const url = this.router
        .createUrlTree([], { queryParams: { category: this.selectedCategory, brand: this.selectedBrand } })
        .toString();
      this.location.go(url);
      // this.productResourcesService.getProduct$({
      //   brandNames: ["r"],
      //   categoryNames: ["r"]
      // }).subscribe((resp) => {
      //   this.searchResults = resp;
      //   console.log('this.datatableElement',this.datatableElement);
      //   this.datatableElement.dtInstance.then((dtInstance: DataTables.Api) => {
      //     // Destroy the table first
      //     dtInstance.destroy();
      //     // Call the dtTrigger to rerender again
      //     this.dtTrigger.next();
      //   });
      //   // this.spinner.hide();
      //   // this.datatableElement.dtInstance.then((dtInstance: DataTables.Api) => {
      //   //   dtInstance.draw();
      //   // });
      // });
      this.datatableElement.dtInstance.then((dtInstance: DataTables.Api) => {
        dtInstance.draw();
      });
    }
  }
  search() {
    this.selectedCategory = '';
    this.selectedBrand = '';
    const url = this.router.createUrlTree([], { queryParams: { product: this.searchCriteria.productName } }).toString();
    this.location.go(url);
    this.datatableElement.dtInstance.then((dtInstance: DataTables.Api) => {
      dtInstance.draw();
    });
  }
  searchBox: string;
  searchCriteria: ISearchCriteria = new ISearchCriteria();
  searchResults: IProduct[] = [];
  initiateDatatable() {
    const that = this;
    this.dtOptions = {
      ordering: false,
      pageLength: 50,
      responsive: true,
      search: false,
      pagingType: 'full_numbers',
      searching: false,
      serverSide: true,
      processing: false,
      preDrawCallback: (settings) => {
        settings._iDisplayLength = 50;
      },
      ajax: (dataTablesParameters: any, callback) => {
        // if (!this.selectedBrand || !this.selectedCategory)
        //   return;
        this.spinner.show();
        that.searchCriteria.skip = Number.parseInt(dataTablesParameters.start);
        this.searchCriteria.take = dataTablesParameters.length;
        if (this.selectedBrand) {
          this.searchCriteria.brandNames = [this.selectedBrand];
        } else this.searchCriteria.brandNames = null;
        if (this.selectedCategory) {
          this.searchCriteria.categoryNames = [this.selectedCategory];
        } else this.searchCriteria.categoryNames = null;

        this.productResourcesService.getProductWithHealth$(this.searchCriteria).subscribe((g) => {
          this.searchResults = g.result;
          this.spinner.hide();

          callback({
            recordsTotal: g.totalCount,
            recordsFiltered: g.totalCount,
            data: [],
          });
        });
      },
    };
  }
}
