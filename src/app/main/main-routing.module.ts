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

const routes: Routes = [
  { path: '', redirectTo: '/addProductResources', pathMatch: 'full' },
  Shell.childRoutes([{ path: 'addProductResources', component: AddProductResourcesComponent, data: { title: extract('Add Product Resources') } }]),
  Shell.childRoutes([{ path: 'DiscoverSpecificationResources', component: DiscoverSpecificationResourcesComponent, data: { title: extract('Discover Resources For Specification') } }]),
  Shell.childRoutes([{ path: 'ProductDefinition', component: ProductDefinitionComponent, data: { title: extract('Product Definition') } }]),
  Shell.childRoutes([{ path: 'ProductSpecification', component: ProductSpecificationComponent, data: { title: extract('Product Specification') } }]),
  Shell.childRoutes([{ path: 'ManageProductResources', component: ManageProductResourcesComponent, data: { title: extract('Manage Product Resources') } }]),
  Shell.childRoutes([{ path: 'NewProduct', component: NewProductComponent, data: { title: extract('New Product') } }]),
  Shell.childRoutes([{ path: 'NewSpecification', component: NewSpecificationComponent, data: { title: extract('New Specification') } }]),
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  providers: [],
})
export class MainRoutingModule {}