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

  userss:User[] =[]
  title = 'Final-revision-25-7';
  @ViewChild(HeaderComponent) childcomp! : HeaderComponent;
    @ViewChild('title') titleElement!: ElementRef;
     
proval:any;
  userdetails = [ {
      name: 'sp', sirname:'pawar', age:'30'
  }]

  constructor(private servmsg: SharedService , private route : Router){
    this.servmsg.sendServicedata(this.title);
   
  }
  ngOnInit(): void {
    // console.log(typeof(thistitle))
    this.Mapfun()
    range(10,3).subscribe((val) => console.log(val))
 this.servmsg.subfun('hellow from subject')
      this.obs();
      this.pro();
  }


  Mapfun() {
    let Mymap = new Map();
    Mymap.set('name', 'ang');
    Mymap.set(1,'number is');
    console.log('Map-------',Mymap , typeof(Mymap));
   console.log( Mymap.get('name'));
   console.log(Mymap.has('name'));
  //  console.log(Mymap.delete(1));
     console.log('Map-------',Mymap , typeof(Mymap));

     for(let [key,value] of  Mymap) {
        console.log(key, value)
     }
     let age =12;
     let res = (age >18) ? 'adult' : 'aged';
     console.log(res)
  }
  obsopera() {
  
  }
  pro() {
    var proval = new Promise((resolve,reject) =>{
       let val =true;
       if(val==true) {
        resolve('promise resolved')
       } else {
        reject('promise rejected')
       }
    }) 
      proval.then((res) => console.log(res))
             .catch((err) =>console.log(err))
      from(proval).subscribe(val=>  console.log('val', val))
  }
  obs() {
    const obsval = new Observable( obser => {
      obser.next(' first value');
      obser.next(' second value');

    })
    obsval.subscribe((val) => {
      console.log(val)
    })
  }
  callHeader() {
    this.childcomp.headermethis();   // ✅ Works after view init;
    this.route.navigate(['/product', {id: 101}]);
    sessionStorage.setItem('user', JSON.stringify(this.userdetails));
  }  ngAfterViewChecked() {
    console.log('🔄 ngAfterViewChecked called (runs on every change detection)');
  }

  ngAfterViewInit() {
    console.log('ngAfterViewInit called');
    this.titleElement.nativeElement.style.color = 'blue';
  }

}
