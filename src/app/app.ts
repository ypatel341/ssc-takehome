import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <h2 style="margin:16px 0;">Users</h2>
    <router-outlet></router-outlet>
  `,
  styleUrl: './app.css'
})
export class App {}
