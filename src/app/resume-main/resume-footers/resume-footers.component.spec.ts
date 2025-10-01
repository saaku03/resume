import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResumeFootersComponent } from './resume-footers.component';

describe('ResumeFootersComponent', () => {
  let component: ResumeFootersComponent;
  let fixture: ComponentFixture<ResumeFootersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResumeFootersComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResumeFootersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
