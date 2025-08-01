import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css']
})
export class UserDetailsComponent implements OnInit {
  use! :FormGroup
  userdetail = {
      username:'',
      usercontact:''
  }
  constructor( private fb :FormBuilder) { }

  ngOnInit(): void {
    this.use = this.fb.group({
        usename:[''],
        contact:['']

    }) 
  }
userdetails(user:any){
  console.log('I m here', user.value);
  this.userdetail= user;
  console.log("user value",this.userdetail)
}
usdetail(){
  this.use;
  console.log(this.use);
  console.log(this.use.value)
}
}
