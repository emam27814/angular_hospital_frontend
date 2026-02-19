import { Component, OnInit } from '@angular/core';
import { RoleService } from 'src/app/services/role.service';
import { UserService } from 'src/app/services/user.service';
import { Role } from 'src/app/models/role.model';
import { User } from 'src/app/models/user.model';

@Component({
  selector: 'app-role',
  templateUrl: './role.component.html',
  styleUrls: ['./role.component.scss']
})
export class RoleComponent implements OnInit {

  roles: Role[] = [];

  newRole: Role = {
    roleName: '',
    description: '',
    active: true
  };

  isEditMode: boolean = false; // For edit mode

  // Tab Management
  activeTab: 'roles' | 'users' = 'roles';

  // Users state
  users: any[] = [];
  selectedUser: any = null;
  selectedRoleId: number | null = null;
  searchTerm: string = '';

  constructor(
    private roleService: RoleService,
    private userService: UserService
  ) { }

  ngOnInit(): void {
    this.loadRoles();
    this.loadUsers();
  }

  // Load all roles
  loadRoles(): void {
    this.roleService.getAllRoles().subscribe((data: Role[]) => {
      this.roles = data;
    });
  }

  // Add new role
  saveRole(): void {
    this.roleService.createRole(this.newRole).subscribe(() => {
      this.resetForm();
      this.loadRoles();
    });
  }

  // Edit role: load into form
  editRole(role: Role): void {
    this.isEditMode = true;
    this.newRole = { ...role }; // clone to avoid direct mutation
  }

  // Update role
  updateRole(): void {
    if (!this.newRole.id) return;

    this.roleService.updateRole(this.newRole.id, this.newRole).subscribe(() => {
      this.resetForm();
      this.loadRoles();
    });
  }

  // Cancel editing
  cancelEdit(): void {
    this.resetForm();
  }

  // Reset form to default
  private resetForm(): void {
    this.isEditMode = false;
    this.newRole = { roleName: '', description: '', active: true };
  }

  // Toggle role status
  toggleStatus(role: Role): void {
    role.active = !role.active;
    this.roleService.updateRole(role.id!, role).subscribe();
  }

  // Delete role
  deleteRole(id: number): void {
    if (confirm('Are you sure you want to delete this role?')) {
      this.roleService.deleteRole(id).subscribe(() => this.loadRoles());
    }
  }

  // --- User Management ---
  loadUsers(): void {
    this.userService.getAllUsers().subscribe((data: User[]) => {
      this.users = data;
    });
  }

  switchTab(tab: 'roles' | 'users'): void {
    this.activeTab = tab;
  }

  updateUserRole(user: any, event: any): void {
    const roleId = event.target.value;
    const selectedRole = this.roles.find(r => r.id == roleId);

    if (selectedRole) {
      const updatedUser = { ...user, roles: [selectedRole] };
      this.userService.updateUser(user.id, updatedUser).subscribe({
        next: () => {
          // Success feedback could go here
          this.loadUsers();
        },
        error: (err: any) => {
          console.error('Error updating role', err);
          alert('Failed to update user role');
        }
      });
    }
  }

  getFilteredUsers(): any[] {
    if (!this.searchTerm) return this.users;
    return this.users.filter(u =>
      u.username.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      (u.fullName && u.fullName.toLowerCase().includes(this.searchTerm.toLowerCase()))
    );
  }

}
