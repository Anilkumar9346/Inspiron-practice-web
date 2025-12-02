import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilterItemsPipe } from './filter-items-pipe';

describe('FilterItemsPipe', () => {
  let component: FilterItemsPipe;
  let fixture: ComponentFixture<FilterItemsPipe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FilterItemsPipe]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FilterItemsPipe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
