import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { Role } from 'src/app/models/role.model';
import { User } from 'src/app/models/user.model';
import { AuthService } from 'src/app/services/auth.service';
import { RoleService } from 'src/app/services/role.service';

@Component({
  selector: 'app-patient-registration',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {

  roles: Role[] = [];


  user: User = {
    username: '',
    password: '',
    fullName: '',
    email: '',
    phone: '',
    status: 'ACTIVE',
    roles: []
  };


  // selectedRoleId!: number;
  selectedRoleId: number | null = null;



  constructor(
    private authService: AuthService,
    private roleService: RoleService,
    private router: Router

  ) { }


  ngOnInit(): void {
    // this.loadRoles();
  }


  loadRoles(): void {
    this.roleService.getAllRoles().subscribe(data => {
      this.roles = data;
    });
  }


  register(): void {
    // const selectedRole = this.roles.find(r => r.id === this.selectedRoleId);
    // if (selectedRole) {
    // this.user.roles = [selectedRole];
    // }


    this.authService.register(this.user).subscribe({
      next: (response) => {
        alert(response.message || 'Registration successful');
        this.resetForm();
        this.router.navigate(['/login']);
      },
      error: (err) => {
        // alert(err.error.message || 'Registration failed');
        if (err.error && err.error.message) {
          alert(err.error.message);
        } else {
          alert('Registration failed');
        }
      }
    });
  }


  resetForm(): void {
    this.user = {
      username: '',
      password: '',
      fullName: '',
      email: '',
      phone: '',
      status: 'ACTIVE',
      roles: []
    };
  }

}