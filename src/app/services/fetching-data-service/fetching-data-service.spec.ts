import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FetchingDataService } from './fetching-data-service';

describe('FetchingDataService', () => {
  let component: FetchingDataService;
  let fixture: ComponentFixture<FetchingDataService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FetchingDataService]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FetchingDataService);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
