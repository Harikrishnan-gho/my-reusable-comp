import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MyReusableComp } from './my-reusable-comp';

describe('MyReusableComp', () => {
  let component: MyReusableComp;
  let fixture: ComponentFixture<MyReusableComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyReusableComp]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MyReusableComp);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
