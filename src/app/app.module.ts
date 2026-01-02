import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';  // ✅ Import here
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './component/header/header.component';
import { ProductsComponent } from './product-details/products/products.component';
import { ProductDetailsComponent } from './product-details/products/product-details/product-details.component';
import { UserDetailsComponent } from './user-info/user-details/user-details.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TabledataComponent } from './users-table/tabledata/tabledata.component';
import { HighlightDirective } from './Directive/highlight.directive';
import { UseercrudComponent } from './crud/useercrud/useercrud.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    ProductsComponent,
    ProductDetailsComponent,
    UserDetailsComponent,
    TabledataComponent,
    HighlightDirective,
    UseercrudComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
