import { AfterContentChecked, AfterContentInit, Component, ContentChild, ElementRef, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from 'src/app/service/product.service';
import { SharedService } from 'src/app/service/shared.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit ,AfterContentInit {
    @ContentChild('projected') projected!: ElementRef;
    products : any[] =[];
    newProduct :any = {name: '', price: '' };
      editProduct: any = null;
  //   products=[{
  //     name:'laptop', price:'25'
  // }]
  productinfo =[];
  constructor( private sharedser: SharedService , private route:ActivatedRoute, private productser: ProductService) { }

  ngOnInit(): void {
   this.loadproduct()
      this.sharedser.changemsg.subscribe((data) =>
      {
        console.log('shared service done', data
        )
      }
      )
     const det = this.route.snapshot.paramMap.get('id');
     console.log(det)

 const details = JSON.parse(sessionStorage.getItem('user') || '{}');
console.log(details.name);  //

}
loadproduct() {
     this.productser.getallproduct().subscribe((data) =>{
        console.log(data)
        this.products =data;
      })
}

addproduct() {
    if(!this.newProduct.name || !this.newProduct.price) return;
    const maxId = this.products.length > 0 ? Math.max(...this.products.map(p => p.id)) : 0;
  const productToAdd = { ...this.newProduct, id: maxId + 1 }
    this.productser.addProduct(productToAdd).subscribe(() => {
        this.newProduct ={ name:'', price:''};
    });
    this.loadproduct()
}

startEdit(product:any) {
    this.editProduct = {...product}
}
saveEdit () {
  this.productser.editProduct(this.editProduct.id , this.products).subscribe(() =>{
      this.editProduct =null;
      this.loadproduct()
  })
}

  cancelEdit() {
    this.editProduct = null;
  }

  deleteProduct(id:number) {
    this.productser.deleteProduct(id).subscribe(()=> {
      this.loadproduct()
    })
  }

















  prodetails( e:any) {
    console.log('received',e)
    this.productinfo = e;
    console.log(this.productinfo)
  }
    ngAfterContentInit() {
    console.log('✅ ngAfterContentInit called');
    if (this.projected) {
      this.projected.nativeElement.style.color = 'red';
      console.log('Projected Content:', this.projected.nativeElement.textContent);
    }
}
}