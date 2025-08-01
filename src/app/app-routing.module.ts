import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductsComponent } from './product-details/products/products.component';
import { AdminDataComponent } from './admin/admin-data/admin-data.component';
import { AuthGuard } from './guard/auth.guard';

const routes: Routes = [
  {
    path:'product' , component:ProductsComponent
  },
  {
    path:'admin',loadChildren: () => import('./admin/admin.module').then((m) => m.AdminModule),
    canActivate:[AuthGuard]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
