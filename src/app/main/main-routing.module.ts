import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { extract } from '@app/i18n';
import { Shell } from '@app/shell/shell.service';
import { AddProductResourcesComponent } from './product-resources/add-product-resources/add-product-resources.component';
import { DiscoverSpecificationResourcesComponent } from './product-resources/discover-specification-resources/discover-specification-resources.component';
import { ProductDefinitionComponent } from './product-definition/product-definition.component';
import { ProductSpecificationComponent } from './product-specification/product-specification.component';
import { ManageProductResourcesComponent } from './product-resources/manage-product-resources/manage-product-resources.component';
import { NewProductComponent } from './product-definition/new-product/new-product.component';
import { NewSpecificationComponent } from './product-specification/new-specification/new-specification.component';
import { AddProductResourceBySpecificationidComponent } from './product-resources/add-product-resource-by-specificationid/add-product-resource-by-specificationid.component';
import { ProductResourceNavigationComponent } from './product-resources/product-resource-navigation/product-resource-navigation.component';
import { ReplaceResourceComponent } from './product-resources/replace-resource/replace-resource.component';
import { ManuallyReportedUrlsComponent } from './product-resources/manage-product-resources/manuallyreported-urls/manuallyreported-urls.component';
import { ExploreUrlsComponent } from './product-resources/manage-product-resources/explore-urls/explore-urls.component';
import { SpecificationsMonitoringComponent } from './product-resources/manage-product-resources/specifications-monitoring/specifications-monitoring.component';
import { DiscoverAttributesComponent } from './attributes/discover-attributes/discover-attributes.component';
import { AttributeValuesComponent } from './attributes/edit-attribute-values/attribute-values.component';
import { NewAttributeValueComponentComponent } from './attributes/new-attribute-value/new-attribute-value.component';
import { UrlsStatusComponent } from './product-resources/manage-product-resources/urls-status/urls-status.component';

const routes: Routes = [
  { path: '', redirectTo: '/ProductDefinition', pathMatch: 'full' },
  Shell.childRoutes([
    {
      path: 'addProductResources',
      component: AddProductResourcesComponent,
      data: { title: extract('Add Product Resources') },
    },
  ]),
  Shell.childRoutes([
    {
      path: 'DiscoverSpecificationResources',
      component: DiscoverSpecificationResourcesComponent,
      data: { title: extract('Discover Resources For Specification') },
    },
  ]),
  Shell.childRoutes([
    {
      path: 'DiscoverAttributes',
      component: DiscoverAttributesComponent,
      data: { title: extract('Discover Attributes') },
    },
  ]),
  Shell.childRoutes([
    {
      path: 'ProductDefinition',
      component: ProductDefinitionComponent,
      data: { title: extract('Product Definition') },
    },
  ]),
  Shell.childRoutes([
    {
      path: 'ProductSpecification',
      component: ProductSpecificationComponent,
      data: { title: extract('Product Specification') },
    },
  ]),
  Shell.childRoutes([
    {
      path: 'ManageProductResources',
      component: ManageProductResourcesComponent,
      data: { title: extract('Manage Product Resources') },
    },
  ]),
  Shell.childRoutes([
    {
      path: 'ManuallyReportedResources',
      component: ManuallyReportedUrlsComponent,
      data: { title: extract('Manually Reported Resources') },
    },
  ]),
  Shell.childRoutes([
    {
      path: 'ExploreResources',
      component: ExploreUrlsComponent,
      data: { title: extract('Explore All Resources') },
    },
  ]),
  Shell.childRoutes([
    {
      path: 'SpecificationsMonitoring',
      component: SpecificationsMonitoringComponent,
      data: { title: extract('Specifications Monitoring') },
    },
  ]),
  Shell.childRoutes([{ path: 'NewProduct', component: NewProductComponent, data: { title: extract('New Product') } }]),
  Shell.childRoutes([
    { path: 'NewSpecification', component: NewSpecificationComponent, data: { title: extract('New Specification') } },
  ]),
  Shell.childRoutes([
    {
      path: 'AddProductResourceBySpecId',
      component: AddProductResourceBySpecificationidComponent,
      data: { title: extract('Add Product Resources') },
    },
  ]),
  Shell.childRoutes([
    {
      path: 'ProductResourceNavigation',
      component: ProductResourceNavigationComponent,
      data: { title: extract('Navigate to Product Resources') },
    },
  ]),
  Shell.childRoutes([
    { path: 'ReplaceResource', component: ReplaceResourceComponent, data: { title: extract('Replace Resource Link') } },
  ]),
  Shell.childRoutes([
    {
      path: 'AttributeValues',
      component: AttributeValuesComponent,
      data: { title: extract('Attribute Values') },
    },
  ]),
  Shell.childRoutes([
    {
      path: 'NewAttributeValue',
      component: NewAttributeValueComponentComponent,
      data: { title: extract('Add New Attribute Value') },
    },
  ]),
  Shell.childRoutes([
    {
      path: 'UrlsStatus',
      component: UrlsStatusComponent,
      data: { title: extract('Managed Urls Status') },
    },
  ]),
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  providers: [],
})
export class MainRoutingModule {}
