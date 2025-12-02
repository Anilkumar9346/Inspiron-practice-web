import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-item',
  imports: [CommonModule,RouterLink],
  templateUrl: './user-item.html',
  styleUrl: './user-item.css',
})
export class UserItem {
@Input() userItem:any
}
