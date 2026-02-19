import { Component, OnInit } from '@angular/core';
import { Department } from '../../models/department.model';
import { DepartmentService } from '../../services/department.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-manage-departments',
  templateUrl: './manage-departments.component.html',
  styleUrls: ['./manage-departments.component.scss']
})
export class ManageDepartmentsComponent implements OnInit {

  departments: Department[] = [];
  isFormOpen = false;
  isEditMode = false;

  departmentForm: Department = {
    name: '',
    description: '',
    contactNumber: '',
    floor: '',
    headOfDepartment: '',
    servicesOffered: '',
    active: true
  };

  constructor(private departmentService: DepartmentService) { }

  ngOnInit(): void {
    this.loadDepartments();
  }

  loadDepartments() {
    this.departmentService.getAllDepartments().subscribe({
      next: (data) => {
        this.departments = data;
      },
      error: (err) => {
        console.error('Error fetching departments', err);
        Swal.fire('Error', 'Failed to load departments.', 'error');
      }
    });
  }

  openForm(department?: Department) {
    this.isFormOpen = true;
    if (department) {
      this.isEditMode = true;
      this.departmentForm = { ...department };
    } else {
      this.isEditMode = false;
      this.resetForm();
    }
  }

  closeForm() {
    this.isFormOpen = false;
    this.resetForm();
  }

  resetForm() {
    this.departmentForm = {
      name: '',
      description: '',
      contactNumber: '',
      floor: '',
      headOfDepartment: '',
      servicesOffered: '',
      active: true
    };
  }

  saveDepartment() {
    if (this.isEditMode) {
      this.updateDepartment();
    } else {
      this.createDepartment();
    }
  }

  createDepartment() {
    this.departmentService.createDepartment(this.departmentForm).subscribe({
      next: (res) => {
        Swal.fire('Success', 'Department created successfully!', 'success');
        this.loadDepartments();
        this.closeForm();
      },
      error: (err) => {
        console.error('Error creating department', err);
        Swal.fire('Error', 'Failed to create department.', 'error');
      }
    });
  }

  updateDepartment() {
    if (!this.departmentForm.id) return;
    this.departmentService.updateDepartment(this.departmentForm.id, this.departmentForm).subscribe({
      next: (res) => {
        Swal.fire('Success', 'Department updated successfully!', 'success');
        this.loadDepartments();
        this.closeForm();
      },
      error: (err) => {
        console.error('Error updating department', err);
        Swal.fire('Error', 'Failed to update department.', 'error');
      }
    });
  }

  deleteDepartment(id: number) {
    Swal.fire({
      title: 'Are you sure?',
      text: "You won't be able to revert this!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    }).then((result: any) => {
      if (result.isConfirmed) {
        this.departmentService.deleteDepartment(id).subscribe({
          next: () => {
            Swal.fire('Deleted!', 'Department has been deleted.', 'success');
            this.loadDepartments();
          },
          error: (err) => {
            console.error('Error deleting department', err);
            Swal.fire('Error', 'Failed to delete department.', 'error');
          }
        });
      }
    });
  }
}
