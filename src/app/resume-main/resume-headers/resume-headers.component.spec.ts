import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResumeHeadersComponent } from './resume-headers.component';

describe('ResumeHeadersComponent', () => {
  let component: ResumeHeadersComponent;
  let fixture: ComponentFixture<ResumeHeadersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ResumeHeadersComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResumeHeadersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
