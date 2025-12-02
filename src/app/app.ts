import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { map, Observable } from 'rxjs';
import { LoginForm } from './components/login-form/login-form';

@Component({ 
  standalone: true,
  selector: 'app-root',
  imports: [RouterOutlet , CommonModule,RouterLink,RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
}) 

export class App implements OnInit {
  constructor(public loginService : LoginForm){}
  
  ngOnInit(): void { 
    console.log("ngOnInit Called In App" );
    console.log("loginService" , this.loginService);
    console.log(this.loginService.onsubmitSuccess("Ll;kjkvuvAKSJFHG"));
  }
  
  protected readonly title = signal('YouTube');
}
