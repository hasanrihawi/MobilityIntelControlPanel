import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { ICategory, IBrand } from '@app/main/models/cartegory.model';
import { Observable } from 'rxjs';
import { IProduct } from '@app/main/models/products.model';
import { ISpecification } from '@app/main/models/specification.model';
import { IProvider } from '@app/main/models/provider.model';
import { ProductResourcesService } from '../product-resources.service';
import { IFilterSelected } from '@app/home/models/attributes.model';
import { IOption } from 'ng-select';
import { map, finalize } from 'rxjs/operators';
import { isSyntheticPropertyOrListener } from '@angular/compiler/src/render3/util';
import { NgxSpinnerService } from 'ngx-spinner';
import { zip } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { SnotifyPosition, SnotifyService } from 'ng-snotify';
@Component({
  selector: 'app-add-product-resource-by-specificationid',
  templateUrl: './add-product-resource-by-specificationid.component.html',
  styleUrls: ['./add-product-resource-by-specificationid.component.scss'],
})
export class AddProductResourceBySpecificationidComponent implements OnInit {
  constructor(
    revealConfig: NgsRevealConfig,
    private productResources: ProductResourcesService,
    private spinner: NgxSpinnerService,
    private route: ActivatedRoute,
    private snotifyService: SnotifyService
  ) {
    revealConfig.duration = 500;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }
  personalInfo = false;
  specificationDetails: ISpecification;
  specId = this.route.snapshot.paramMap.get('id');
  ngOnInit() {
    this.specId = this.route.snapshot.paramMap.get('id');
    this.productResources.getSpecificationById$(this.specId).subscribe((h) => {
      this.specificationDetails = h;
      this.spinner.hide('loader');
    });
  }
  specList: any;
  urlResult: any;
  checkText() {
    if (this.urls.startsWith(' ')) return false;
    else if (this.urls) {
      this.ableToSave = true;
    } else this.ableToSave = false;
  }
  urls: string;
  ableToSave: boolean = false;
  submit() {
    if (!this.urls) {
      return;
    }
    this.spinner.show('loader');
    this.ableToSave = false;
    var itemsInTextArea = this.urls.split('\n');
    this.productResources
      .postUrls$({
        specificationReferenceId: this.specId,
        urls: itemsInTextArea,
      })
      .subscribe(
        (g) => {
          this.urlResult = g;
          console.log(this.urlResult);
          this.urls = '';
          this.snotifyService.info('request has been processed, Please check the output for details', {
            position: SnotifyPosition.centerTop,
            timeout: 30000,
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
        },
        (error) => {
          console.log(error);
          this.ableToSave = true;
          this.snotifyService.error(
            'URLs not Added, please make sure that you are trying to add valid urls from one of the supported providers in the system',
            {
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
            }
          );
          this.spinner.hide('loader');
        }
      );
  }
}
