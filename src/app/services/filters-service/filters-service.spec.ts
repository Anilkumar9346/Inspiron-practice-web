import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FiltersService } from './filters-service';

describe('FiltersService', () => {
  let component: FiltersService;
  let fixture: ComponentFixture<FiltersService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FiltersService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FiltersService);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
