import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ResumeFootersComponent } from './resume-main/resume-footers/resume-footers.component';

const routes: Routes = [];

@NgModule({
  imports: [RouterModule.forRoot(routes),ResumeFootersComponent],
  exports: [RouterModule]
})
export class AppRoutingModule { }
