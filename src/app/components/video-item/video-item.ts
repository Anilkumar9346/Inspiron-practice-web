import { CommonModule, CurrencyPipe, TitleCasePipe } from '@angular/common';
import { Component ,Input} from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  standalone : true,
  selector: 'app-video-item',
  imports: [RouterLink,CommonModule , CurrencyPipe , TitleCasePipe],
  templateUrl: './video-item.html',
  styleUrl: './video-item.css',
})
export class VideoItem {
@Input() videoItem: any;
}
