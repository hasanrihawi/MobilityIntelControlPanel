import { Component, OnInit, OnDestroy } from '@angular/core';
import {
  ILinkActivityInfoResponse,
  IActivityDayStatusCount,
  ILinkActivityInfo,
} from '@app/main/models/productResource.model';
import { Subject } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ISpecification } from '@app/main/models/specification.model';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';
import { IAttribute } from '@app/main/models/attribute.model';

@Component({
  selector: 'app-discover-attributes.',
  templateUrl: './discover-attributes.component.html',
  styleUrls: ['./discover-attributes.component.scss'],
})
export class DiscoverAttributesComponent implements OnInit, OnDestroy {
  constructor(
    private productResourcesService: ProductResourcesService,
    private modalService: NgbModal,
    private route: ActivatedRoute,
    private router: Router,
    private spinner: NgxSpinnerService
  ) {}
  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }
  prodId: string;
  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<void> = new Subject<void>();
  //specId: string;
  //specificationDetails: ISpecification;
  ngOnInit(): void {
    this.spinner.show();
    this.initiateDatatable();
    // //this.specId = this.route.snapshot.paramMap.get('id');
    // this.productResourcesService.getSpecificationById$(this.specId).subscribe(h => {
    //   // this.prodId = h.productReferenceId;
    //   this.specificationDetails = h;
    // });
    // if (!this.specId) {
    //   return // do action here
    // }
    this.productResourcesService.getAttributes$().subscribe((resp) => {
      this.searchResults = resp;
      this.dtTrigger.next();
      this.spinner.hide();
      // this.spinner.hide('searchArea');
    });
  }

  goToAddAddNewProductsPage() {
    // this.router.navigate(['/AddProductResourceBySpecId', { id: this.specId }]);
  }

  searchResults: IAttribute[];
  initiateDatatable() {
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
