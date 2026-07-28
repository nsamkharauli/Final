import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmartStore } from './smart-store';

describe('SmartStore', () => {
  let component: SmartStore;
  let fixture: ComponentFixture<SmartStore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SmartStore],
    }).compileComponents();

    fixture = TestBed.createComponent(SmartStore);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
