import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardDialogNewsComponent } from './card-dialog-news.component';

describe('CardDialogNewsComponent', () => {
  let component: CardDialogNewsComponent;
  let fixture: ComponentFixture<CardDialogNewsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardDialogNewsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardDialogNewsComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
