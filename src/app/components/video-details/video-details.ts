import { Component, Input ,OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { Header } from '../header/header';
@Component({
  selector: 'app-video-details',
  imports: [Header,CommonModule],
  templateUrl: './video-details.html',
  styleUrl: './video-details.css',
})
export class VideoDetails implements OnInit {

  id : string | null = null;
  videoData: any;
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
    console.log("videoDetail in VideoDetails Component :"); 
    this.fetchVideoDetails(this.id);
    
  }

  fetchVideoDetails(id: string | null) {
    if (!id) {
      console.error("Invalid video ID");
      return;
    }

    const apiUrl = `https://www.apirequest.in/video/api/id/${id}`;
    const observableResponse = this.http.get<any>(apiUrl);

    setTimeout(() => {
      console.log("Fetching video details from API...");
      observableResponse.subscribe({
        next: (response) => {
          this.videoData = response[0];
          console.log("Video details response: ", response);
          console.log("Video Data: ", this.videoData);
        },
        error: (error) => {
          console.error("Error fetching video details: ", error);
        }
    });
    }, 1500);

  }
}