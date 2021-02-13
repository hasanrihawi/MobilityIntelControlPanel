import { Component, OnInit, OnDestroy } from '@angular/core';
import {
  ILinkActivityInfoResponse,
  IActivityDayStatusCount,
  ILinkActivityInfo,
} from '@app/main/models/productResource.model';
import { ProductResourcesService } from '../product-resources.service';
import { Subject } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ISpecification } from '@app/main/models/specification.model';
import { ILinkInfo, ILinkInfoResponse } from '@app/main/models/productResourceInfo.model';
import { ISearchCriteria } from '@app/main/models/searchResponse.model';

@Component({
  selector: 'app-discover-specification-resources',
  templateUrl: './discover-specification-resources.component.html',
  styleUrls: ['./discover-specification-resources.component.scss'],
})
export class DiscoverSpecificationResourcesComponent implements OnInit, OnDestroy {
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
  specId: string;
  specificationDetails: ISpecification;
  ngOnInit(): void {
    this.spinner.show();
    this.initiateDatatable();
    this.specId = this.route.snapshot.paramMap.get('id');
    this.productResourcesService.getSpecificationById$(this.specId).subscribe((h) => {
      // this.prodId = h.productReferenceId;
      this.specificationDetails = h;
    });
    if (!this.specId) {
      return; // do action here
    }
    this.searchCriteria.skip = 0;
    this.searchCriteria.take = 500;
    this.searchCriteria.specificationReferenceId = this.specId;
    this.productResourcesService.getLinks$(this.searchCriteria).subscribe((resp) => {
      this.searchResults = resp.result;
      this.dtTrigger.next();
      this.spinner.hide();
      // this.spinner.hide('searchArea');
    });
  }

  goToAddAddNewProductsPage() {
    this.router.navigate(['/AddProductResourceBySpecId', { id: this.specId }]);
  }

  searchCriteria: ISearchCriteria = new ISearchCriteria();
  searchResults: ILinkInfo[];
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
