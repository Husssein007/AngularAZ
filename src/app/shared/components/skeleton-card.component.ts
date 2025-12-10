import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skeleton-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="glass-card p-4 animate-pulse">
      @if (type === 'player') {
        <div class="flex items-center gap-4">
          <div class="bg-dark-lighter h-16 w-16 rounded-full"></div>
          <div class="flex-1">
            <div class="bg-dark-lighter h-4 rounded mb-2"></div>
            <div class="bg-dark-lighter h-3 rounded w-2/3"></div>
          </div>
        </div>
      } @else if (type === 'team') {
        <div class="text-center">
          <div class="bg-dark-lighter h-24 w-24 rounded-full mx-auto mb-4"></div>
          <div class="bg-dark-lighter h-4 rounded mb-2"></div>
          <div class="bg-dark-lighter h-3 rounded w-2/3 mx-auto"></div>
        </div>
      } @else if (type === 'highlight') {
        <div class="bg-dark-lighter h-48 rounded-lg mb-4"></div>
        <div class="bg-dark-lighter h-4 rounded mb-2"></div>
        <div class="bg-dark-lighter h-3 rounded w-2/3"></div>
      } @else if (type === 'news') {
        <div class="bg-dark-lighter h-48"></div>
        <div class="p-4">
          <div class="bg-dark-lighter h-4 rounded mb-2"></div>
          <div class="bg-dark-lighter h-3 rounded w-2/3"></div>
        </div>
      } @else {
        <div class="bg-dark-lighter h-32 rounded"></div>
      }
    </div>
  `
})
export class SkeletonCardComponent {
  @Input() type: 'player' | 'team' | 'highlight' | 'news' | 'default' = 'default';
}
