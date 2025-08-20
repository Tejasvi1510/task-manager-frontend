import { Component } from '@angular/core';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {

  constructor(private apiService:ApiService,private router:Router)
  {}


  get isAuntheticated():boolean
  {
    return this.apiService.isAuntheticated();
  }

  logout()
  {
     const isLogout=confirm("Do you really want to logout?");
     if(isLogout)
     {
       this.apiService.logout();
       this.router.navigate(['/login']);
     }
     
  }

}
