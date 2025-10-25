import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InfoLigue } from './info-ligue';

describe('InfoLigue', () => {
  let component: InfoLigue;
  let fixture: ComponentFixture<InfoLigue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InfoLigue]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InfoLigue);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
