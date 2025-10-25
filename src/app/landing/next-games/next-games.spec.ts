import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NextGames } from './next-games';

describe('NextGames', () => {
  let component: NextGames;
  let fixture: ComponentFixture<NextGames>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NextGames]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NextGames);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
