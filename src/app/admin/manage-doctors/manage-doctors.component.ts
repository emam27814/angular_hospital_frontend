import { Component, OnInit } from '@angular/core';
import { Doctor } from 'src/app/models/doctor.model';
import { Department } from 'src/app/models/department.model';
import { DoctorService } from 'src/app/services/doctor.service';
import { DepartmentService } from 'src/app/services/department.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-manage-doctors',
  templateUrl: './manage-doctors.component.html',
  styleUrls: ['./manage-doctors.component.scss']
})
export class ManageDoctorsComponent implements OnInit {

  doctors: Doctor[] = [];
  departments: Department[] = [];
  isFormOpen = false;
  isEditMode = false;

  doctorForm: Doctor = this.getEmptyDoctor();

  constructor(
    private doctorService: DoctorService,
    private departmentService: DepartmentService
  ) { }

  ngOnInit(): void {
    this.loadDoctors();
    this.loadDepartments();
  }

  getEmptyDoctor(): Doctor {
    return {
      fullName: '',
      specialization: '',
      licenseNumber: '',
      phone: '',
      email: '',
      userName: '',
      experienceYears: 0,
      consultationFee: 0,
      availabilityStatus: 'AVAILABLE',
      qualification: '',
      registrationNumber: '',
      shiftTiming: '',
      consultationType: 'IN_PERSON',
      bio: '',
      photo: '',
      department: { name: '' } // Placeholder for department select
    };
  }

  loadDoctors() {
    this.doctorService.getAllDoctors().subscribe({
      next: (res) => {
        this.doctors = res;
      },
      error: (err) => {
        console.error('Error fetching doctors', err);
        Swal.fire('Error', 'Failed to load doctors.', 'error');
      }
    });
  }

  loadDepartments() {
    this.departmentService.getAllDepartments().subscribe({
      next: (res) => {
        this.departments = res;
      },
      error: (err) => {
        console.error('Error fetching departments', err);
        Swal.fire('Error', 'Failed to load departments.', 'error');
      }
    });
  }

  openForm(doctor?: Doctor) {
    this.isFormOpen = true;
    if (doctor) {
      this.isEditMode = true;
      this.doctorForm = { ...doctor };
      // Ensure department is handled correctly for the select input
      if (!this.doctorForm.department) {
        this.doctorForm.department = { name: '' };
      }
    } else {
      this.isEditMode = false;
      this.doctorForm = this.getEmptyDoctor();
    }
  }

  closeForm() {
    this.isFormOpen = false;
    this.doctorForm = this.getEmptyDoctor();
  }

  saveDoctor() {
    if (this.isEditMode) {
      this.updateDoctor();
    } else {
      this.createDoctor();
    }
  }

  createDoctor() {
    this.doctorService.createDoctor(this.doctorForm).subscribe({
      next: () => {
        Swal.fire('Success', 'Doctor added successfully!', 'success');
        this.loadDoctors();
        this.closeForm();
      },
      error: (err) => {
        console.error('Error creating doctor', err);
        Swal.fire('Error', 'Failed to add doctor.', 'error');
      }
    });
  }

  updateDoctor() {
    if (!this.doctorForm.id) return;
    this.doctorService.updateDoctor(this.doctorForm.id, this.doctorForm).subscribe({
      next: () => {
        Swal.fire('Success', 'Doctor updated successfully!', 'success');
        this.loadDoctors();
        this.closeForm();
      },
      error: (err) => {
        console.error('Error updating doctor', err);
        Swal.fire('Error', 'Failed to update doctor.', 'error');
      }
    });
  }

  deleteDoctor(id: number) {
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
        this.doctorService.deleteDoctor(id).subscribe({
          next: () => {
            Swal.fire('Deleted!', 'Doctor has been deleted.', 'success');
            this.loadDoctors();
          },
          error: (err) => {
            console.error('Error deleting doctor', err);
            Swal.fire('Error', 'Failed to delete doctor.', 'error');
          }
        });
      }
    });
  }

  compareDepartments(d1: Department, d2: Department): boolean {
    return d1 && d2 ? d1.id === d2.id : d1 === d2;
  }
}
