import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

import { CoreModule } from '@core';
import { SharedModule } from '@shared';
import { NgsRevealModule } from 'ngx-scrollreveal';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FormsModule } from '@angular/forms';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { PERFECT_SCROLLBAR_CONFIG } from 'ngx-perfect-scrollbar';
import { PerfectScrollbarConfigInterface } from 'ngx-perfect-scrollbar';

import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { DataTablesModule } from 'angular-datatables';
import { NgApexchartsModule } from 'ng-apexcharts';
import { AddProductResourcesComponent } from './product-resources/add-product-resources/add-product-resources.component';
import { MainRoutingModule } from './main-routing.module';
import { SelectModule } from 'ng-select';
import { DiscoverSpecificationResourcesComponent } from './product-resources/discover-specification-resources/discover-specification-resources.component';
import { ProductDefinitionComponent } from './product-definition/product-definition.component';
import { ProductDefinitionRowComponent } from './product-definition/product-definition-row/product-definition-row.component';
import { ProductSpecificationComponent } from './product-specification/product-specification.component';
import { ProductSpecRowComponent } from './product-specification/product-spec-row/product-spec-row.component';
import { ManageProductResourcesComponent } from './product-resources/manage-product-resources/manage-product-resources.component';
import { ReportedUrlsComponent } from './product-resources/manage-product-resources/reported-urls/reported-urls.component';
import { NewProductComponent } from './product-definition/new-product/new-product.component';
import { NewSpecificationComponent } from './product-specification/new-specification/new-specification.component';
import { ProductNameHeaderComponent } from './product-specification/product-name-header/product-name-header.component';
import { SelectAttrComponent } from './product-specification/new-specification/select-attr/select-attr.component';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { AddProductResourceBySpecificationidComponent } from './product-resources/add-product-resource-by-specificationid/add-product-resource-by-specificationid.component';
import { ProductResourceNavigationComponent } from './product-resources/product-resource-navigation/product-resource-navigation.component';
import { ReplaceResourceComponent } from './product-resources/replace-resource/replace-resource.component';
import { MomentModule } from 'ngx-moment';
import { SpecificationHeaderComponent } from './product-resources/specification-header/specification-header.component';
import { ManuallyReportedUrlsComponent } from './product-resources/manage-product-resources/manuallyreported-urls/manuallyreported-urls.component';
import { LinkInfoRowComponent } from './product-resources/manage-product-resources/link-info-row/link-info-row.component';
import { ExploreUrlsComponent } from './product-resources/manage-product-resources/explore-urls/explore-urls.component';
import { SpecificationsMonitoringComponent } from './product-resources/manage-product-resources/specifications-monitoring/specifications-monitoring.component';
import { SpecificationInfoRowComponent } from './product-resources/manage-product-resources/specification-info-row/specification-info-row.component';
import { DiscoverAttributesComponent } from './attributes/discover-attributes/discover-attributes.component';
import { AttributeRowComponent } from './attributes/discover-attributes/attribute-row/attribute-row.component';
import { AttributeValueRowComponent } from './attributes/edit-attribute-values/attribute-value-row/attribute-value-row.component';
import { AttributeValuesComponent } from './attributes/edit-attribute-values/attribute-values.component';
import { attributeNameHeaderComponent } from './attributes/edit-attribute-values/attribute-name-header/attribute-name-header.component';
import { NewAttributeValueComponentComponent } from './attributes/new-attribute-value/new-attribute-value.component';
import { UrlsStatusComponent } from './product-resources/manage-product-resources/urls-status/urls-status.component';
import { UrlStatusRowComponent } from './product-resources/manage-product-resources/urls-status/url-status-row/url-status-row.component';
import { ProductdetailsRowComponent } from './product-specification/productdetails-spec-row/productdetails-row.component';
import { LinkActivityRowComponent } from './product-resources/manage-product-resources/reported-urls/link-activity-row/link-activity-row.component';
const DEFAULT_PERFECT_SCROLLBAR_CONFIG: PerfectScrollbarConfigInterface = {
  suppressScrollX: true,
};
@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    CoreModule,
    SharedModule,
    NgsRevealModule,
    MainRoutingModule,
    NgbModule,
    NgxSpinnerModule,
    FormsModule,
    SlickCarouselModule,
    PerfectScrollbarModule,
    DataTablesModule,
    NgApexchartsModule,
    NgxSkeletonLoaderModule,
    SelectModule,
    SweetAlert2Module.forRoot(),
    MomentModule.forRoot({
      relativeTimeThresholdOptions: {
        m: 59,
      },
    }),
  ],
  declarations: [
    AddProductResourcesComponent,
    DiscoverSpecificationResourcesComponent,
    LinkActivityRowComponent,
    LinkInfoRowComponent,
    ProductDefinitionComponent,
    AttributeRowComponent,
    DiscoverAttributesComponent,
    AttributeValueRowComponent,
    AttributeValuesComponent,
    attributeNameHeaderComponent,
    NewAttributeValueComponentComponent,
    ProductDefinitionRowComponent,
    ProductSpecificationComponent,
    ProductdetailsRowComponent,
    ProductSpecRowComponent,
    ManageProductResourcesComponent,
    ReportedUrlsComponent,
    UrlsStatusComponent,
    UrlStatusRowComponent,
    ManuallyReportedUrlsComponent,
    ExploreUrlsComponent,
    SpecificationInfoRowComponent,
    SpecificationsMonitoringComponent,
    NewProductComponent,
    NewSpecificationComponent,
    ProductNameHeaderComponent,
    SelectAttrComponent,
    AddProductResourceBySpecificationidComponent,
    ProductResourceNavigationComponent,
    ReplaceResourceComponent,
    SpecificationHeaderComponent,
  ],
  providers: [
    {
      provide: PERFECT_SCROLLBAR_CONFIG,
      useValue: DEFAULT_PERFECT_SCROLLBAR_CONFIG,
    },
  ],
})
export class MainModule {}
