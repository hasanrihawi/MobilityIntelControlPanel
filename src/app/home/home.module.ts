import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

import { CoreModule } from '@core';
import { SharedModule } from '@shared';
import { HomeRoutingModule } from './home-routing.module';
import { NgsRevealModule } from 'ngx-scrollreveal';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FormsModule } from '@angular/forms';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { ProductsComponent } from './products/products.component';
import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { PERFECT_SCROLLBAR_CONFIG } from 'ngx-perfect-scrollbar';
import { PerfectScrollbarConfigInterface } from 'ngx-perfect-scrollbar';
import { AttributesListComponent } from './products/attribute/attributes.component';
import { ProductsService } from './products/products.service';
import { PriceBoxComponent } from './products/priceBox/priceBox.component';
import { DataTablesModule } from 'angular-datatables';
import { ProductRowComponent } from './products/productRow/productRow.component';
import { FilterByPipe } from './products/attribute/filter.pipe';
import { NgApexchartsModule } from 'ng-apexcharts';
import { HomeComponent } from './dashboard/home.component';
import { RatioHistoryComponent } from './dashboard/ratioHistory/ratioHistory.component';
import { DashboardService } from './dashboard/dashboard.service';
import { WatchListComponent } from './dashboard/watchList/watchList.component';
import { ComparisonChartComponent } from './dashboard/comparisonChart/comparisonChart.component';
import { RatioLiveComponent } from './dashboard/ratioLive/ratioLive.component';
import { ProfileComponent } from './profile/profile.component';
import { FaqComponent } from './faq/faq.component';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';

const DEFAULT_PERFECT_SCROLLBAR_CONFIG: PerfectScrollbarConfigInterface = {
  suppressScrollX: true,
};
@NgModule({
  imports: [
    CommonModule,
    TranslateModule,
    CoreModule,
    SharedModule,
    HomeRoutingModule,
    NgsRevealModule,
    NgbModule,
    NgxSpinnerModule,
    FormsModule,
    SlickCarouselModule,
    PerfectScrollbarModule,
    DataTablesModule,
    NgApexchartsModule,
    NgxSkeletonLoaderModule,
  ],
  declarations: [
    HomeComponent,
    ProductsComponent,
    AttributesListComponent,
    PriceBoxComponent,
    ProductRowComponent,
    FilterByPipe,
    WatchListComponent,
    ComparisonChartComponent,
    RatioLiveComponent,
    RatioHistoryComponent,
    ProfileComponent,
    FaqComponent,
  ],
  providers: [
    DashboardService,
    ProductsService,
    {
      provide: PERFECT_SCROLLBAR_CONFIG,
      useValue: DEFAULT_PERFECT_SCROLLBAR_CONFIG,
    },
  ],
})
export class HomeModule {}
