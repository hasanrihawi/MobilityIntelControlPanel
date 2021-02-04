import { Component, OnInit, OnDestroy } from '@angular/core';
import { ILinkActivityInfoResponse, IActivityDayStatusCount } from '@app/main/models/productResource.model';
import { Subject } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ProductResourcesService } from '../product-resources/product-resources.service';
import { ISpecification } from '../models/specification.model';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { IProductDetails } from '../models/products.model';

@Component({
  selector: 'app-product-specification',
  templateUrl: './product-specification.component.html',
  styleUrls: ['./product-specification.component.scss'],
})
export class ProductSpecificationComponent implements OnInit, OnDestroy {
  constructor(
    private productResourcesService: ProductResourcesService,
    private route: ActivatedRoute,
    private router: Router,
    private spinner: NgxSpinnerService
  ) {
    this.productId = this.route.snapshot.paramMap.get('id');
  }
  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }
  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<void> = new Subject<void>();
  productId: string;
  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id');
    if (!this.productId) {
      return; //Do action here
    }

    this.spinner.show();
    this.initiateDatatable();
    this.productResourcesService.getProductDetails$(this.productId).subscribe((resp: IProductDetails) => {
      this.searchResults = resp;
      console.log('this.searchResults', this.searchResults);
      this.dtTrigger.next();
      this.spinner.hide();
    });
  }
  goToAddSpecificationPage() {
    this.router.navigate(['/NewSpecification', { id: this.productId }]);
  }
  searchResults: IProductDetails;
  initiateDatatable() {
    const that = this;
    this.dtOptions = {
      ordering: false,
      pageLength: 100,
      responsive: true,
      search: true,
      searching: true,
      serverSide: false,
      processing: false,
    };
  }
  onDeleteItem(item: string) {
    // this.searchResults = this.searchResults.filter(g=>g.productReferenceId!=item);
  }
}
