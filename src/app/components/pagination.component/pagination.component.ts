// pagination.component.ts
import { Component, input, output, ChangeDetectionStrategy, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-center">

      <!-- First « -->
      <button
        (click)="goTo(1)"
        [disabled]="currentPage() === 1"
        [class]="baseBtn + ' rounded-l-md'"
        title="First page"
      >«</button>

      <!-- Prev ‹ -->
      <button
        (click)="goTo(currentPage() - 1)"
        [disabled]="currentPage() === 1"
        [class]="baseBtn + ' -ml-px'"
        title="Previous page"
      >‹</button>

      <!-- Page numbers -->
      <button
        *ngFor="let page of pages()"
        (click)="goTo(page)"
        [class]="page === currentPage() ? activeBtn + ' -ml-px' : baseBtn + ' -ml-px'"
        [title]="'Page ' + page"
      >{{ page }}</button>

      <!-- Next › -->
      <button
        (click)="goTo(currentPage() + 1)"
        [disabled]="currentPage() === totalPages()"
        [class]="baseBtn + ' -ml-px'"
        title="Next page"
      >›</button>

      <!-- Last » -->
      <button
        (click)="goTo(totalPages())"
        [disabled]="currentPage() === totalPages()"
        [class]="baseBtn + ' -ml-px rounded-r-md'"
        title="Last page"
      >»</button>

    </div>
  `,
})
export class PaginationComponent {
  totalPages = input<number>(10);
  currentPage = input<number>(1);
  pageChange = output<number>();

  private pagesSignal = signal<number[]>([]);
  pages = this.pagesSignal.asReadonly();

  baseBtn = [
    'flex items-center justify-center w-11 h-11 text-sm font-medium',
    'border border-gray-300 bg-white text-gray-600 z-0',
    'hover:bg-blue-50 hover:text-blue-600 hover:border-blue-400 hover:z-10',
    'transition-colors duration-150 select-none cursor-pointer',
    'disabled:opacity-40 disabled:cursor-not-allowed',
    'disabled:hover:bg-white disabled:hover:text-gray-400 disabled:hover:border-gray-300',
  ].join(' ');

  activeBtn = [
    'flex items-center justify-center w-11 h-11 text-sm font-medium',
    'border border-blue-500 bg-blue-500 text-white z-10',
    'select-none cursor-default',
  ].join(' ');

  constructor() {
    effect(() => {
      this.buildPages();
    });
  }

  goTo(page: number): void {
    if (page < 1 || page > this.totalPages() || page === this.currentPage()) return;
    this.pageChange.emit(page);
  }

  private buildPages(): void {
    const range = 1;
    const start = Math.max(1, this.currentPage() - range);
    const end = Math.min(this.totalPages(), this.currentPage() + range);
    this.pagesSignal.set(Array.from({ length: end - start + 1 }, (_, i) => start + i));
  }
}