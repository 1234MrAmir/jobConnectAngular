import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { JwtService } from '../../services/jwt-service';

@Component({
  imports: [RouterLink],
  selector: 'app-account-setting',
  styleUrl: './account-setting.css',
  templateUrl: './account-setting.html',
})
export class AccountSetting {
  constructor(private jwtService:JwtService, private router:Router){}
   logOut(){
    this.jwtService.removeToken();
    this.router.navigate(['/login']);
   }
}
