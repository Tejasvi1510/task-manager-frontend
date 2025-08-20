import { Component } from '@angular/core';
import { FormBuilder,FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {

  regForm:FormGroup;
  error!:string;
  constructor(private fb:FormBuilder,private apiService:ApiService,private router:Router){
     this.regForm = this.fb.group({
      username: ['', [Validators.required, Validators.email]],
      password: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.maxLength(20)
      ]]
    });
  }

  onSubmit()
  {
    if(this.regForm.invalid)
    {
       this.error="Fill the form";
       return;
    }
    this.error="";
    this.apiService.registerUser(this.regForm.value).subscribe(
       (resp)=>{
          if(resp.statusCode==200)
          {
             this.router.navigate(['/login']);
          }
       },
       (err)=>{
          this.error= err.message || "registration not successfull";
       }
    );
  }

}
