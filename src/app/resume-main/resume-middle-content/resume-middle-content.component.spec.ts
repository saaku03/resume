import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResumeMiddleContentComponent } from './resume-middle-content.component';

describe('ResumeMiddleContentComponent', () => {
  let component: ResumeMiddleContentComponent;
  let fixture: ComponentFixture<ResumeMiddleContentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResumeMiddleContentComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResumeMiddleContentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
