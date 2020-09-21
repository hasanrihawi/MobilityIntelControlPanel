import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { extract } from '@app/i18n';
import { Shell } from '@app/shell/shell.service';
import { ProductsComponent } from './products/products.component';
import { HomeComponent } from './dashboard/home.component';
import { ProfileComponent } from './profile/profile.component';
import { FaqComponent } from './faq/faq.component';

const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  Shell.childRoutes([{ path: 'home', component: HomeComponent, data: { title: extract('Home') } }]),
  Shell.childRoutes([
    { path: 'products', component: ProductsComponent, data: { title: extract('Mobility Intel - Product List') } },
  ]),
  Shell.childRoutes([
    { path: 'profile', component: ProfileComponent, data: { title: extract('Mobility Intel - Profile') } },
  ]),
  Shell.childRoutes([{ path: 'faq', component: FaqComponent, data: { title: extract('Mobility Intel - FAQ') } }]),
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  providers: [],
})
export class HomeRoutingModule {}
