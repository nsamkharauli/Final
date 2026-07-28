import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DproductList } from './dproduct-list';

describe('DproductList', () => {
  let component: DproductList;
  let fixture: ComponentFixture<DproductList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DproductList],
    }).compileComponents();

    fixture = TestBed.createComponent(DproductList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
