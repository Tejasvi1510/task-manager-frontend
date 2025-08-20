import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
   loginForm:FormGroup;
   error!:string;
   constructor(private fb:FormBuilder,private apiService:ApiService,private router:Router){
      this.loginForm=this.fb.group(
        {
          username:["",Validators.required],
          password:["",Validators.required]
        }
      );
   }
   onSubmit()
   {
    if(this.loginForm.invalid)
    {
      this.error="Fill the form";
      return;
    }
    this.apiService.loginUSer(this.loginForm.value).subscribe(
      (resp)=>{
         if(resp.statusCode==200)
         {
           this.apiService.saveToken(resp.data);
           this.router.navigate(['/task']);
         }
      },
      (err)=>{
        this.error="Wrong credentials";
      }
    );
   }
}
