import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DcategoryList } from './dcategory-list';

describe('DcategoryList', () => {
  let component: DcategoryList;
  let fixture: ComponentFixture<DcategoryList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DcategoryList],
    }).compileComponents();

    fixture = TestBed.createComponent(DcategoryList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
