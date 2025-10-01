import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ResumeFootersComponent } from './resume-main/resume-footers/resume-footers.component';
import { ResumeHeadersComponent } from './resume-main/resume-headers/resume-headers.component';
import { ResumeMainModule } from './resume-main/resume-main.module';
import { ResumeMiddleContentComponent } from './resume-main/resume-middle-content/resume-middle-content.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ResumeFootersComponent,
    ResumeHeadersComponent,
    ResumeMainModule,
    ResumeMiddleContentComponent
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
