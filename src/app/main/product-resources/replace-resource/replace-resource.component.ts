import { Component, OnInit } from '@angular/core';
import { NgsRevealConfig } from 'ngx-scrollreveal';
import { ProductResourcesService } from '../product-resources.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ActivatedRoute } from '@angular/router';
import { Observable, zip } from 'rxjs';
import { ISpecification } from '@app/main/models/specification.model';
import { SnotifyPosition, SnotifyService } from 'ng-snotify';
import { Location } from '@angular/common';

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
    private route: ActivatedRoute,
    private location: Location,
    private snotifyService: SnotifyService
  ) {
    revealConfig.duration = 500;
    revealConfig.easing = 'cubic-bezier(0.645, 0.045, 0.355, 1)';
  }
  personalInfo = false;
  specificationDetails: ISpecification;
  linkId = this.route.snapshot.paramMap.get('id');
  specId = this.route.snapshot.paramMap.get('specId');
  ngOnInit() {
    this.spinner.show('loader');
    this.productResources.getSpecificationById$(this.specId).subscribe((h) => {
      this.specificationDetails = h;
      this.spinner.hide('loader');
    });
  }
  specList: any;
  checkText() {
    if (this.urls.startsWith(' ')) return false;
    else if (this.urls) {
      this.ableToSave = true;
    } else this.ableToSave = false;
  }
  urls: string;
  urlResult: any;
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
          this.urls = '';
          this.urlResult = g;
          if (this.urlResult.newLinkAdded.length > 0)
            this.productResources.deleteLink(this.linkId).subscribe(
              (f) => {},
              (error) => {
                alert('Sorry, a problem occurred, the new link added but the old link did not removed');
                that.spinner.hide('loader');
              }
            );
          that.spinner.hide('loader');
          this.snotifyService.info('request has been processed, Please check the output for details', {
            position: SnotifyPosition.centerTop,
            timeout: 30000,
            buttons: [
              {
                text: 'OK',
                action: (toast) => {
                  this.snotifyService.remove(toast.id);
                  //this.location.back();
                },
                bold: true,
              },
            ],
          });
        },
        (error) => {
          alert('Sorry, a problem occurred, operations did not complete');
          that.spinner.hide('loader');
        }
      );
  }
}
