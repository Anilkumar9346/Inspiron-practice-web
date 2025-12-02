import { CommonModule, CurrencyPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-item',
  imports: [CommonModule,CurrencyPipe],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css',
})
export class ProductItem implements OnInit{
  productData:any;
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

    const apiUrl = `https://fakestoreapi.com/products/${id}`;
    const observableResponse = this.http.get<any>(apiUrl);
      console.log("Fetching video details from API...");
      observableResponse.subscribe({
        next: (response) => {
          this.productData = response;
          console.log("Video details response: ", response);
          console.log("Video Data: ", this.productData);
        },
        error: (error) => {
          console.error("Error fetching video details: ", error);
        }
    });
  }
}
