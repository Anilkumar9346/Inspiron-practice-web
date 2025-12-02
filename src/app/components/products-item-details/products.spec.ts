import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductItemDetails } from './products';

describe('ProductItemDetails', () => {
  let component: ProductItemDetails;
  let fixture: ComponentFixture<ProductItemDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductItemDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductItemDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
