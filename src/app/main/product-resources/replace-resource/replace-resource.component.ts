import { Component, OnInit } from '@angular/core';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { ProductResourcesService } from '../product-resources.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ActivatedRoute } from '@angular/router';
import { Observable, zip } from 'rxjs';
import { IProvider } from '@app/main/models/provider.model';

@Component({
  selector: 'app-replace-resource',
  templateUrl: './replace-resource.component.html',
  styleUrls: ['./replace-resource.component.scss'],
})
export class ReplaceResourceComponent implements OnInit {
  constructor(
    revealConfig: NgsRevealConfig,
    private productResources: ProductResourcesService,
    private spinner: NgxSpinnerService,
    private route: ActivatedRoute
  ) {
    revealConfig.duration = 500;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }
  selectedProvider: string;
  providers: Observable<IProvider[]>;
  personalInfo = false;
  linkId = this.route.snapshot.paramMap.get('id');
  specId = this.route.snapshot.paramMap.get('specId');
  ngOnInit() {
    this.spinner.show('loader');
    this.providers = this.productResources.getProvider$();
    zip(this.providers).subscribe(
      (result) => this.spinner.hide('loader') // result is an array with the responses [respA, respB]
    );
  }
  specList: any;
  checkText() {
    if (this.urls.startsWith(' ')) return false;
    else if (this.urls && this.selectedProvider) {
      this.ableToSave = true;
    } else this.ableToSave = false;
  }
  urls: string;
  ableToSave: boolean = false;
  submit() {
    var that = this;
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
          console.log(g);
          this.urls = '';
          this.productResources.deleteLink(this.linkId).subscribe(
            (f) => {
              that.spinner.hide('loader');
            },
            (error) => {
              alert('Sorry, a problem occurred, the new link added but the old link did not removed');
              that.spinner.hide('loader');
            }
          );
        },
        (error) => {
          alert('Sorry, a problem occurred, operations did not complete');
          that.spinner.hide('loader');
        }
      );
  }
}
