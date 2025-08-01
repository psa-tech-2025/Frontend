import { Injectable } from '@angular/core';
import { BehaviorSubject, observable, Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SharedService {
  private obsmsg = new BehaviorSubject <any>('initial');

  private submsg = new Subject<any>();
  public submsgchang$ = this.submsg.asObservable()


  public changemsg = this.obsmsg.asObservable();
  constructor() { }

  subfun(msg:any) {
    this.submsg.next(msg)
  }
  sendServicedata (msg:string) {
      this.obsmsg.next(msg)
  }
}
