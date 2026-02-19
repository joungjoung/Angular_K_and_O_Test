import { Component, signal, computed } from '@angular/core';
import { inject } from '@angular/core';

import { CardDialogNewsComponent } from '../../components/card-dialog-news.component/card-dialog-news.component';
import { PaginationComponent } from '../../components/pagination.component/pagination.component';

import { ItemNew } from '../../shared/models/item-new';
import { NewsService } from '../../shared/services/news.service';

@Component({
  selector: 'app-home',
  imports: [PaginationComponent, CardDialogNewsComponent],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private newsService = inject(NewsService);
  protected items: ItemNew[] = this.newsService.getItems();

  pageShow = signal(1);
  pageSize = signal(5);
  pageTotal = computed(() => Math.ceil(this.items.length / this.pageSize()));

  dialogNews = signal<boolean>(false);
  selectedNewsId = signal<number | null>(null);

  showItems() {
    const startIndex = (this.pageShow() - 1) * this.pageSize();
    const endIndex = startIndex + this.pageSize();
    return this.items.slice(startIndex, endIndex);
  }

  onPageChange(newPage: number) {
    this.pageShow.set(newPage);
  }

  onViewItem(item: ItemNew) {
    this.selectedNewsId.set(item.Newsid);
    this.dialogNews.set(true);
  }

  showDateDDMMYYYY(dateStr: string): string {
    const date = new Date(dateStr);
    const year = date.getFullYear() + 543; // Convert to Thai year
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Months are zero-based
    const day = date.getDate().toString().padStart(2, '0');
    return `${day}/${month}/${year}`;
  }

  onStatusChange(newsid: number, checked: boolean) {
    this.newsService.editStatus(newsid, checked);
  }
}
