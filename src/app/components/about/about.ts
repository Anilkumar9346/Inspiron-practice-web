import { Component, OnInit } from '@angular/core';
import { Header } from '../header/header';
import { Router } from '@angular/router';

@Component({
  standalone : true,
  selector: 'app-about',
  imports: [Header],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About implements OnInit {

  constructor(private router : Router){}
  
  ngOnInit(): void {
    const jwtToken: any  = localStorage.getItem('jwtToken');
    console.log("JWTTOKEN" , jwtToken);
    if(!jwtToken){
      console.log("No JWT Token found, redirecting to login page.");
      this.router.navigate(['/login']);
    }
  }

}
