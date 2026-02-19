import { Component, OnInit } from '@angular/core';
import { DoctorService } from '../../services/doctor.service';

@Component({
  selector: 'app-patient-list',
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.scss']
})
export class PatientListComponent implements OnInit {

  showForm = false;
  // We'll track the ID of the doctor being edited, rather than just the index, 
  // though index is useful for array manipulation, ID is needed for API.
  editingDoctorId: number | null = null;

  formData: any = {
    id: null,
    fullName: "",
    specialization: "",
    qualification: "",
    experienceYears: null,
    phone: "",
    email: "",
    licenseNumber: "",
    photo: "",
    consultationFee: null,
    availabilityStatus: "AVAILABLE",
    registrationNumber: "",
    shiftTiming: "",
    consultationType: "",
    bio: ""
  };

  doctors: any[] = [];

  constructor(private doctorService: DoctorService) { }

  ngOnInit(): void {
    this.getAllDoctors();
  }

  getAllDoctors() {
    this.doctorService.getAllDoctors().subscribe({
      next: (res) => {
        this.doctors = res;
      },
      error: (err) => {
        console.error('Error fetching doctors:', err);
      }
    });
  }

  openAddForm() {
    this.editingDoctorId = null;
    this.formData = {
      id: null,
      fullName: "",
      specialization: "",
      qualification: "",
      experienceYears: null,
      phone: "",
      email: "",
      licenseNumber: "",
      photo: "",
      consultationFee: null,
      availabilityStatus: "AVAILABLE",
      registrationNumber: "",
      shiftTiming: "",
      consultationType: "",
      bio: ""
    };
    this.showForm = true;
  }

  openEditForm(doctor: any) {
    this.editingDoctorId = doctor.id;
    this.formData = { ...doctor };
    this.showForm = true;
  }

  saveDoctor() {
    if (this.editingDoctorId) {
      // Update existing
      this.doctorService.updateDoctor(this.editingDoctorId, this.formData).subscribe({
        next: (res) => {
          alert('Doctor updated successfully.');
          this.getAllDoctors();
          this.closeForm();
        },
        error: (err) => {
          console.error('Error updating doctor:', err);
          const errorMsg = err.error?.message || err.statusText || 'Unknown error';
          alert('Failed to update doctor: ' + errorMsg);
        }
      });
    } else {
      // Create new
      this.doctorService.createDoctor(this.formData).subscribe({
        next: (res) => {
          alert('Doctor added successfully.');
          this.getAllDoctors();
          this.closeForm();
        },
        error: (err) => {
          console.error('Error creating doctor:', err);
          const errorMsg = err.error?.message || err.statusText || 'Unknown error';
          alert('Failed to add doctor: ' + errorMsg);
        }
      });
    }
  }

  deleteDoctor(id: number) {
    if (confirm('Are you sure you want to delete this doctor?')) {
      this.doctorService.deleteDoctor(id).subscribe({
        next: () => {
          alert('Doctor has been deleted.');
          this.getAllDoctors();
        },
        error: (err) => {
          console.error('Error deleting doctor:', err);
          alert('Failed to delete doctor.');
        }
      });
    }
  }

  closeForm() {
    this.showForm = false;
  }

}
