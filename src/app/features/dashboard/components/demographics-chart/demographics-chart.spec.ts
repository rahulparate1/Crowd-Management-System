import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DemographicsChart } from './demographics-chart';

describe('DemographicsChart', () => {
  let component: DemographicsChart;
  let fixture: ComponentFixture<DemographicsChart>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DemographicsChart]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DemographicsChart);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
