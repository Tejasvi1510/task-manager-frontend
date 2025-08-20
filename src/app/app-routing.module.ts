import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { TaskComponent } from './task/task.component';
import { TaskformComponent } from './taskform/taskform.component';

const routes: Routes = [
  {path:"register",component:RegisterComponent},
  {path:"",redirectTo:"login",pathMatch:'full'},
  {path:"login",component:LoginComponent},
  {path:"task",component:TaskComponent},
  {path:"task/add",component:TaskformComponent},
  {path:"task/edit/:id",component:TaskformComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
