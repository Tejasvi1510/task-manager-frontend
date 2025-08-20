import { CanActivateFn } from '@angular/router';
import { ApiService } from './api.service';
import { Router } from '@angular/router';
import { inject } from '@angular/core';


export const guardGuard: CanActivateFn = (route, state) => {
  const apiService=inject(ApiService);
  const router=inject(Router);
     if(apiService.isAuntheticated())
     {
      return true;
     }
     else{
      return router.navigate(['/login']);
     }

};

