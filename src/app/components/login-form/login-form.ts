import { Component , Injectable , OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login-form.html',
  styleUrls: ['./login-form.css']
})

@Injectable({providedIn : 'root'})
export class LoginForm {
  private url = 'https://apis.ccbp.in/login';
  username: string = '';
  password: string = '';
  constructor(private http: HttpClient , private router: Router) {
    console.log("Constructor Called..");
  }

  onsubmitSuccess(jwt_token: string) {
    console.log('onsubmitSuccess Called');
    localStorage.setItem('jwtToken', jwt_token);
    console.log('Login Successful');
    this.router.navigate(['/']);
  }

  ngOnInit() {
    const jwtToken: any  = localStorage.getItem('jwtToken');
    console.log("JWTTOKEN in LoginForm Component" , jwtToken);
    if(jwtToken){
      console.log("JWT Token found, redirecting to home page.");
      this.router.navigate(['/']);
    } 
  }

  async onSubmit()  {
    console.log('onSubmit Called');
    console.log('Username:', this.username);
    console.log('Password:', this.password);

    const userDetails = {
      username: this.username,
      password: this.password
    };

    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userDetails)
    };

    const jwt_token = `oilmiefhuhqcbopr3908249-23;chjtv3br 102c`; // Dummy token for illustration
    this.onsubmitSuccess(jwt_token);
  }
}
