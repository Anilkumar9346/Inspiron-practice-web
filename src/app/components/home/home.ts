import { Component , OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Header } from '../header/header';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { VideoItem } from '../video-item/video-item';
import { UserItem } from '../user-item/user-item';
import { ProductItem } from '../product-item/product-item';
import { FilterItemsPipe } from '../custompipes/filter-items-pipe/filter-items-pipe';
import { LoginService } from '../../services/login-service/login-service';
import { FetchingDataService } from '../../services/fetching-data-service/fetching-data-service';
@Component({
  standalone : true,
  selector: 'app-home',
  imports: [Header , CommonModule,VideoItem ,UserItem,ProductItem , FilterItemsPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})

export class Home implements OnInit {

  apiStatusConstants = {
    initial: "INITIAL",
    success: "SUCCESS",
    failure: "FAILURE",
    inProgress: "IN_PROGRESS",
  };

  apiStatus:string="INITIAL";

  apiProductsresponse:any[] = [];

  selectedCategoriesList:any[] = [];
  selectedRatingList:any[] = [];
  selectedPriceList:any[] = [];

  currentSelectedPrice:number = 0;
  currentSelectedRating:number = 0;

  videosDataArray: any[] = [];
  usersDataArray:any[] = [];
  categories = [
    {
      name:"Electronics",
      checked:false
    },
    {
      name:"Clothing",
      checked:false
    },
    {
      name:"Jewelery",
      checked:false
    }
  ];

  prices:any[] = [
    {
      name:"₹0 – ₹500",
      checked:this.selectedPriceList.includes("₹0 – ₹500")
    },
    {
      name:"₹500 – ₹1000",
      checked:this.selectedPriceList.includes("₹500 – ₹1000")
    },
    {
      name:"₹1000 – ₹2000",
      checked:this.selectedPriceList.includes("₹1000 – ₹2000")
    }
  ]

  ratings:any[] = [
    {
      name:"⭐ 4.0 – 5.0",
      checked:this.selectedRatingList.includes("⭐ 4.0 – 5.0")
    },
    {
      name:"⭐ 3.0 – 4.0",
      checked:this.selectedRatingList.includes("⭐ 3.0 – 4.0")
    },
    {
      name:"⭐ 2.0 – 3.0",
      checked:this.selectedRatingList.includes("⭐ 2.0 – 3.0")

    }
  ]


  searchText:string  = "";
  filteredvideosDataArray = this.videosDataArray;
  isSearchBtnClicked:boolean = false;
  isFilterBtnClicked:boolean = false;
  constructor(private router: Router , private http:HttpClient , public fetchDataService : FetchingDataService) {}

  ngOnInit() {
    this.apiStatus="IN_PROGRESS";
    const jwtToken: any  = localStorage.getItem('jwtToken');
    console.log("JWTTOKEN" , jwtToken);
    if(!jwtToken){
      console.log("No JWT Token found, redirecting to login page.");
      this.router.navigate(['/login']);
    } else {
      console.log("JWT Token found, user is authenticated.");
    }

    const productObservableResponse = this.fetchDataService.fetchData('https://fakestoreapi.com/products');

    //console.log("productObservableResponse" , productObservableResponse)
    const usersObservableResponse = this.fetchDataService.fetchData('https://dummyjson.com/users');

    setTimeout(() => {
      console.log("Fetching video data from API...");

      productObservableResponse.subscribe({
        next: (response) => {
          console.log("Response from product API" , response);
          this.videosDataArray = response.map((item: any) => {
            if(item.category=="men's clothing"){
              return {
                ...item,
                "category" : "Clothing"
              }
            }
            return item
          });
          this.apiProductsresponse = this.videosDataArray;
          this.filteredvideosDataArray=response;
          console.log("Videos Data Array: ", this.videosDataArray);
          this.apiStatus="SUCCESS";
        },
        error: (error) => {
          this.apiStatus="FAILURE";
          console.error("Error fetching video data: ", error);
        }
      });

      usersObservableResponse.subscribe({
        next: (response) => {
          console.log("Response from Users API: ", response);
          this.usersDataArray = response.users;
          console.log("Users Data Array: ", this.usersDataArray);
        },
        error: (error) => {
          console.error("Error fetching Users data: ", error);
        }
      });

    }, 1500);
  }

  onSearch(event:any):void{
    this.searchText = event.target?.value;
    if(this.searchText=="") {
      this.isSearchBtnClicked = false;;
    }
  }

  onClickSearch(){
    this.isSearchBtnClicked = true;
    console.log("onClickSearch Called with ",this.searchText)
    this.filteredvideosDataArray = this.videosDataArray.filter(oneProduct => oneProduct.title.toLowerCase().includes(this.searchText.toLowerCase()));
    console.log("filteredArray : " , this.filteredvideosDataArray)

  }

  onClickFilter(){
    this.isFilterBtnClicked = !this.isFilterBtnClicked
  }

  onClickCategoryItem(event:any){
    console.log("selected Value" , event.target.value)
    const isitemAlreadyChecked = this.selectedCategoriesList.findIndex(category => category==event.target.value.toLowerCase());
    if(isitemAlreadyChecked == -1){
      console.log("Item Not Checked")
      this.selectedCategoriesList.push(event.target.value.toLowerCase());
    }
    else{
      console.log("Item Already Checked")
      this.selectedCategoriesList.splice(isitemAlreadyChecked,1);
    }
    this.categories = this.categories.map(category => {
      if(category.name.toLowerCase() == event.target.value.toLowerCase()){
        return {...category,checked:!category.checked}
      }
      return category
    })
    console.log("selectedCategoriesList after modified -> " , this.selectedCategoriesList);
    console.log( "Function Called..", this.categories)
    console.log("this.categories ", this.categories);

  }

  onClickPriceItem(event:any){
    console.log("selected Value" , event.target.value)
    const isitemAlreadyChecked = this.selectedPriceList.findIndex(price => price==event.target.value);
    if(isitemAlreadyChecked == -1){
      this.selectedPriceList.push(event.target.value);
    }
    else{
      this.selectedPriceList.splice(isitemAlreadyChecked,1);
    }

    console.log("selectedPriceList after modified -> " , this.selectedPriceList)
  }

  onClickRatingItem(event:any){
    console.log("selected Value" , event.target.value)
    const isitemAlreadyChecked = this.selectedRatingList.findIndex(rating => rating==event.target.value);
    if(isitemAlreadyChecked == -1){
      this.selectedRatingList.push(event.target.value);
    }
    else{
      this.selectedRatingList.splice(isitemAlreadyChecked,1);
    }
    console.log("selectedRatingList after modified -> " , this.selectedRatingList);
  }

  onClickApplyFiltersBtn(){
    this.apiStatus="IN_PROGRESS";
    let categoryFilteredProducts = this.apiProductsresponse;

    setTimeout(() => {

      categoryFilteredProducts  = categoryFilteredProducts.filter(product => {
        if(this.selectedCategoriesList.length != 0){
          console.log("product" , product)
          const isMatched = this.selectedCategoriesList.includes(product.category.toLowerCase());
          console.log("is Product Matched -> " , isMatched);
          return isMatched;
        }
        return true;
      })
    
      let categoryAndPriceFilteredProducts = categoryFilteredProducts;
      this.filteredvideosDataArray = categoryAndPriceFilteredProducts;
      this.videosDataArray  = categoryAndPriceFilteredProducts;
      this.apiStatus="SUCCESS";

      console.log("After Clicking Apply Btn selectedCategoriesList" , this.selectedCategoriesList);
      console.log("this.categories" , this.categories)

    },1500);    

    console.log("After Clicking Apply Btn setTimeout() selectedCategoriesList" , this.selectedCategoriesList)
    // categoryAndPriceFilteredProducts = categoryAndPriceFilteredProducts.filter(product => {
    //   if(this.selectedPriceList.length != 0 ){
    //   }
    
    // })
  
  }

  onClickClearFiltersBtn(){
    console.log("onClickClearFiltersBtn Called...")
    this.categories = this.categories.map(category => {
      const modifiedCategory = {...category,checked:false}
      return modifiedCategory
    });
    this.prices = this.prices.map(category => {
      const modifiedCategory = {...category,checked:false}
      return modifiedCategory
    });
    this.ratings = this.ratings.map(category => {
      const modifiedCategory = {...category,checked:false}
      return modifiedCategory
    });

    this.selectedCategoriesList=[];
    this.selectedPriceList=[];
    this.selectedRatingList=[];

    console.log("selectedCategoriesList After Clear-> " , this.selectedCategoriesList)
  }
}
