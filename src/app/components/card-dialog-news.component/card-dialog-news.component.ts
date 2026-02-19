import { Component, ViewChild, input, output, effect, signal, ElementRef, AfterViewInit, OnDestroy, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { ItemNew } from '../../shared/models/item-new';
import { NewsService } from '../../shared/services/news.service';

@Component({
  selector: 'app-card-dialog-news',
  templateUrl: './card-dialog-news.component.html',
  styleUrls: ['./card-dialog-news.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardDialogNewsComponent implements AfterViewInit, OnDestroy {
  @ViewChild('cardDialog') refDialog!: ElementRef<HTMLDialogElement>;
  private newsService = inject(NewsService);

  statusDialog = input<boolean>(false);
  statusDialogChange = output<boolean>();

  // Input: newsid to fetch item from service
  newsid = input<number | null>(null);

  // Fetch item from service based on newsid
  item = computed(() => {
    const id = this.newsid();
    return id !== null ? this.newsService.getItemById(id) : null;
  });

  // Local editable signals
  name = signal('');
  detail = signal('');
  status = signal(false);

  private onBackdropClick = (event: Event) => {
    const target = event.target as Node;
    if (this.refDialog && target === this.refDialog.nativeElement) {
      this.closeDialog();
    }
  };

  constructor() {
    effect(() => {
      if (this.statusDialog()) {
        this.openDialog();
        
        // Refresh item data when dialog opens
        const it = this.item();
        if (it) {
          this.name.set(it.NameNews ?? '');
          this.detail.set(it.Detail ?? '');
          this.status.set(!!it.Status);
        }
      } else {
        this.closeDialog();
      }
    });

    // Sync incoming `item` into local editable signals
    effect(() => {
      const it = this.item();
      if (it) {
        this.name.set(it.NameNews ?? '');
        this.detail.set(it.Detail ?? '');
        this.status.set(!!it.Status);
      } else {
        this.name.set('');
        this.detail.set('');
        this.status.set(false);
      }
    });
  }

  ngAfterViewInit(): void {
    if (this.refDialog) {
      this.refDialog.nativeElement.addEventListener('click', this.onBackdropClick);
    }
  }

  ngOnDestroy(): void {
    if (this.refDialog) {
      this.refDialog.nativeElement.removeEventListener('click', this.onBackdropClick);
    }
  }

  // Method to open the dialog
  openDialog() {
    if (this.refDialog) {
      this.refDialog.nativeElement.showModal();
      console.log('Dialog opened');
    }
  }

  // Method to close the dialog
  closeDialog() {
    if (this.refDialog) {
      this.refDialog.nativeElement.close();
      this.statusDialogChange.emit(false);
    }
  }

  // Handle backdrop click (outside dialog)
  onDialogCancel() {
    this.closeDialog();
  }

  // Handle status change and update service
  onStatusChange(checked: boolean) {
    const currentItem = this.item();
    if (currentItem) {
      this.status.set(checked);
      this.newsService.editStatus(currentItem.Newsid, checked);
    }
  }
}
