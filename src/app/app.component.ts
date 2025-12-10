import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div class="min-h-screen bg-gradient-to-br from-dark via-dark-lighter to-dark">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {
  title = 'ArenaZone';
}
