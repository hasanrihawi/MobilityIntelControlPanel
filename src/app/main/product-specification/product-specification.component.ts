import { Component, OnInit, OnDestroy } from '@angular/core';
import { ILinkActivityInfoResponse, IActivityDayStatusCount } from '@app/main/models/productResource.model';
import { Subject } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ProductResourcesService } from '../product-resources/product-resources.service';
import { ISpecification } from '../models/specification.model';
import { ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';


@Component({
  selector: 'app-product-specification',
  templateUrl: './product-specification.component.html',
  styleUrls: ['./product-specification.component.scss']
})
export class ProductSpecificationComponent implements OnInit, OnDestroy {

  constructor(private productResourcesService: ProductResourcesService, private modalService: NgbModal, private route: ActivatedRoute,
    private spinner: NgxSpinnerService) { }
  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }
  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<void> = new Subject<void>();

  ngOnInit(): void {
    
    var productId = this.route.snapshot.paramMap.get('id');
    if (!productId) {
      return //Do action here
    }
    this.spinner.show();
    this.initiateDatatable();
    this.productResourcesService.getSpecification$({
      referenceId: productId
    }).subscribe((resp: ISpecification[]) => {
      this.searchResults = resp;
      console.log(this.searchResults);
      this.dtTrigger.next();
      this.spinner.hide();

    });
  }

  searchResults: ISpecification[];
  initiateDatatable() {
    const that = this;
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
