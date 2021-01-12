import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { Observable } from 'rxjs';
import { IProvider } from '@app/main/models/provider.model';
import { NgxSpinnerService } from 'ngx-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { SnotifyPosition, SnotifyService } from 'ng-snotify';
import { ProductResourcesService } from '@app/main/product-resources/product-resources.service';
@Component({
  selector: 'app-new-attribute-value',
  templateUrl: './new-attribute-value.component.html',
  styleUrls: ['./new-attribute-value.component.scss'],
  providers: [NgsRevealConfig],
})
export class NewAttributeValueComponentComponent implements OnInit {
  constructor(
    revealConfig: NgsRevealConfig,
    private productResources: ProductResourcesService,
    private spinner: NgxSpinnerService,
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private snotifyService: SnotifyService
  ) {
    revealConfig.duration = 500;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }
  providers: Observable<IProvider[]>;
  personalInfo = false;
  attributeId = this.route.snapshot.paramMap.get('id');
  value: string;
  sort: string;

  ngOnInit() {
    this.attributeId = this.route.snapshot.paramMap.get('id');
    this.spinner.show('loader');
    this.value = '';
    this.sort = '';
  }

  ableToSave: boolean = false;
  submit() {
    if (!this.value) {
      return;
    }
    this.spinner.show('loader');
    this.productResources
      .addNewAttributeValue$(this.attributeId, {
        value: this.value,
        sort: this.sort,
      })
      .subscribe(
        (g) => {
          this.snotifyService.success('The Value Has Been added successfully', {
            position: SnotifyPosition.centerTop,
            timeout: 30000,
            buttons: [
              {
                text: 'OK',
                action: (toast) => {
                  this.snotifyService.remove(toast.id);
                  this.location.back();
                },
                bold: true,
              },
            ],
          });
          this.spinner.hide('loader');
        },
        (error) => {
          console.log(error);
          this.ableToSave = true;
          this.snotifyService.error('Value not added, please make sure for the input data!', {
            position: SnotifyPosition.centerTop,
            timeout: 30000,
            showProgressBar: true,
            buttons: [
              {
                text: 'OK',
                action: (toast) => {
                  this.snotifyService.remove(toast.id);
                },
                bold: true,
              },
            ],
          });
          this.spinner.hide('loader');
        }
      );
  }
}
