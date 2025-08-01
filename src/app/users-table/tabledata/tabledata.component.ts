import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { take } from 'rxjs';
import { SharedService } from 'src/app/service/shared.service';

@Component({
  selector: 'app-tabledata',
  templateUrl: './tabledata.component.html',
  styleUrls: ['./tabledata.component.css']
})
export class TabledataComponent implements OnInit {
  apiPost ="https://jsonplaceholder.typicode.com/posts";
  tableTitle: any[]=[];
  title: any[] =[]
  constructor(private http :HttpClient , private serv : SharedService) { }

  ngOnInit(): void {
    // this.serv.submsgchang$.subscribe((data) => console.log("klfhdjkfhdjkfhjkdfj",data))
    this.dataApi()
  }
  dataApi() {
    this.http.get<any>(this.apiPost).pipe( 
      take(1)
      
    ).subscribe((data)=> {
          take(2)
      console.log(data);
      this.tableTitle = data;
           take(2)
       const tabled = this.tableTitle.filter(f => f.title).map(f =>f.title.toUpperCase());
       console.log('titles',  tabled);

       
       this.title =tabled;
    })
  }

}
