import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-user-item-details',
  imports: [CommonModule],
  templateUrl: './user-item-details.html',
  styleUrl: './user-item-details.css',
})
export class UserItemDetails implements OnInit{
  userData:any;
  id:string | null;

  constructor(private route: ActivatedRoute, private http: HttpClient, private router: Router) {
    console.log("this.route", this.route);
    console.log("this.route.snapshot", this.route.snapshot);
    console.log("this.route.snapshot.paramMap", this.route.snapshot.paramMap);
    console.log(`.log("this.route.snapshot.paramMap.get('id')", this.route.snapshot.paramMap.get('id'));`)
    this.id = this.route.snapshot.paramMap.get('id');
    console.log("Video ID from route params: ", this.id);
    if (this.id) {
     // this.fetchVideoDetails(this.id);
    }
  }

  ngOnInit() : void{
     const jwtToken: any  = localStorage.getItem('jwtToken');
    console.log("JWTTOKEN" , jwtToken);
    if(!jwtToken){
      console.log("No JWT Token found, redirecting to login page.");
      this.router.navigate(['/login']);
    }
    console.log("ProductDetail in ProductDetails Component :"); 
    this.fetchProductetails(this.id);
  }

  fetchProductetails(id:string | null){
    if (!id) {
      console.error("Invalid video ID");
      return;
    }

    const apiUrl = `https://dummyjson.com/users/${id}`;
    const observableResponse = this.http.get<any>(apiUrl);
      console.log("Fetching User details from API...");
      observableResponse.subscribe({
        next: (response) => {
          this.userData = response;
          console.log("User details response: ", response);
          console.log("User Data: ", this.userData);
        },
        error: (error) => {
          console.error("Error fetching User details: ", error);
        }
    });
  }
}
