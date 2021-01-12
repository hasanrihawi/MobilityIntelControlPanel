import { Component, OnInit, OnDestroy } from '@angular/core';
import { ILinkActivityInfoResponse, IActivityDayStatusCount } from '@app/main/models/productResource.model';
import { Subject } from 'rxjs';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';
import { ISpecification } from '@app/main/models/specification.model';

@Component({
  selector: 'app-attribute-value',
  templateUrl: './attribute-values.component.html',
  styleUrls: ['./attribute-values.component.scss'],
})
export class AttributeValuesComponent implements OnInit, OnDestroy {
  constructor(
    private productResourcesService: ProductResourcesService,
    private route: ActivatedRoute,
    private router: Router,
    private spinner: NgxSpinnerService
  ) {
    this.attributeId = this.route.snapshot.paramMap.get('id');
  }
  ngOnDestroy(): void {
    this.dtTrigger.unsubscribe();
  }
  dtOptions: DataTables.Settings = {};
  dtTrigger: Subject<void> = new Subject<void>();
  attributeId: string;
  ngOnInit(): void {
    this.attributeId = this.route.snapshot.paramMap.get('id');
    if (!this.attributeId) {
      return; //Do action here
    }
    this.spinner.show();
    this.initiateDatatable();
    this.productResourcesService.getAttributeValues$(this.attributeId).subscribe((resp: ISpecification[]) => {
      this.searchResults = resp;
      this.dtTrigger.next();
      this.spinner.hide();
    });
  }
  goToAddNewAttValuePage() {
    console.log(this.attributeId);
    this.router.navigate(['/NewAttributeValue', { id: this.attributeId }]);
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
  onDeleteItem(item: string) {
    // this.searchResults = this.searchResults.filter(g=>g.productReferenceId!=item);
  }
}
