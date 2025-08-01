import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css']
})
export class ProductDetailsComponent implements OnInit , OnChanges {
  @Input() productname:any ='';
  @Output() productDetails =new EventEmitter<any>();

  products : any=[];
  constructor( private route: Router) { }

  ngOnInit(): void {
    console.log(this.productname);
       this.products = this.productname;

  }
  ngOnChanges(changes: SimpleChanges): void {
       console.log('ngOnChanges triggered:', changes);
  }
  Productdetais (){
    this.productDetails.emit("product details getting")
  }


}
