import { Component } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
@Component({
  standalone : true,
  selector: 'app-header',
  imports: [RouterLink,RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  constructor(private router: Router) {}
  onClickLogout() {
    localStorage.removeItem('jwtToken');
    console.log("JWT Token removed, logging out.");
    this.router.navigate(['/login']);
  }
}
