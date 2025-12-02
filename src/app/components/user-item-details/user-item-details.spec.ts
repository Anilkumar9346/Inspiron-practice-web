import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserItemDetails } from './user-item-details';

describe('UserItemDetails', () => {
  let component: UserItemDetails;
  let fixture: ComponentFixture<UserItemDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserItemDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserItemDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
