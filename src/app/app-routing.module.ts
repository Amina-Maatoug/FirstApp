import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MemberComponent } from './member/member.component';
import { MemberFormComponent } from './member-form/member-form.component';
//this file is used to define the routes of the application, it will be used to navigate between different components
const routes: Routes = [{
  path: 'create',
  component: MemberFormComponent
},
  {
    path: '',
    component: MemberComponent
  },
  {
    path: '**',  //this means not found (n'importe quel path), if the user tries to access a route that is not defined, it will redirect to the home page
    component: MemberComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
