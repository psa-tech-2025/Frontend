import { AfterContentInit, Component, ContentChild, ElementRef, OnInit, ViewChild } from '@angular/core';
import { SharedService } from './service/shared.service';
import { HeaderComponent } from './component/header/header.component';
import { Router } from '@angular/router';
import { from, Observable, of, range } from 'rxjs';
import { User } from './models/user';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent  implements OnInit  {


  constructor(private servmsg: SharedService , private route : Router){

   
  }
  ngOnInit(): void {
    // console.log(typeof(thistitle))

  }



























}
