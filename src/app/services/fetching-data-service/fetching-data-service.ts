import { HttpClient } from '@angular/common/http';
import { Component, Injectable } from '@angular/core';
import { Route } from '@angular/router';
import { Observable } from 'rxjs';


@Injectable({providedIn : 'root'})
@Component({
  selector: 'app-fetching-data-service',
  imports: [],
  templateUrl: './fetching-data-service.html',
  styleUrl: './fetching-data-service.css',
})
export class FetchingDataService {

  data:any[] = [];
  constructor(private http : HttpClient){}

  fetchData(api : string) : Observable<any>{
    return this.http.get<any[]>(`${api}`);
  } 
  }
