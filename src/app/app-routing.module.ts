import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { ManageAppointmentsComponent } from './admin/manage-appointments/manage-appointments.component';
import { ManageDepartmentsComponent } from './admin/manage-departments/manage-departments.component';
import { ManageDoctorsComponent } from './admin/manage-doctors/manage-doctors.component';
import { ManagePatientsComponent } from './admin/manage-patients/manage-patients.component';
import { ListAppointmentsComponent } from './appointments/list-appointments/list-appointments.component';
import { NewAppointmentComponent } from './appointments/new-appointment/new-appointment.component';
import { ForgotPasswordComponent } from './auth/forgot-password/forgot-password.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { PatientDetailsComponent } from './doctor/patient-details/patient-details.component';
import { PatientListComponent } from './doctor/patient-list/patient-list.component';
import { PrescriptionComponent } from './doctor/prescription/prescription.component';
import { AppointmentHistoryComponent } from './patient/appointment-history/appointment-history.component';
import { ProfileComponent } from './patient/profile/profile.component';
import { RoleComponent } from './components/role/role.component';
import { DoctorDashboardComponent } from './doctor/dashboard/dashboard.component';
import { PatientDashboardComponent } from './patient/dashboard/dashboard.component';
import { HomeComponent } from './components/home/home.component';
import { NotificationComponent } from './notification/notification.component';
import { Help1Component } from './help1/help1.component';
import { DoctorappointmentComponent } from './doctorappointment/doctorappointment.component';
import { PatientappointmentComponent } from './patientappointment/patientappointment.component';
import { PatientprescriptionComponent } from './patientprescription/patientprescription.component';
import { DoctorProfileComponent } from './doctor-profile/doctor-profile.component';
import { DoctorListComponent } from './doctor/doctor-list/doctor-list.component';

const routes: Routes = [
  { path: '', redirectTo: 'admin/dashboard', pathMatch: 'full' },

  { path: 'home', component: HomeComponent },
  { path: 'notification', component: NotificationComponent },
  { path: 'help1', component: Help1Component },
  { path: 'doctorappointment', component: DoctorappointmentComponent },
  { path: 'patientappointment', component: PatientappointmentComponent },
  { path: 'patientprescription', component: PatientprescriptionComponent },
  { path: 'doctorProfile', component: DoctorProfileComponent },



  // Auth
  { path: 'auth/login', component: LoginComponent },
  { path: 'auth/register', component: RegisterComponent },
  { path: 'auth/forgot-password', component: ForgotPasswordComponent },

  // Admin
  { path: 'admin/dashboard', component: DashboardComponent },
  { path: 'admin/doctors', component: ManageDoctorsComponent },
  { path: 'admin/patients', component: ManagePatientsComponent },
  { path: 'admin/appointments', component: ManageAppointmentsComponent },
  { path: 'admin/departments', component: ManageDepartmentsComponent },

  // Doctor
  { path: 'doctor/dashboard', component: DoctorDashboardComponent },
  { path: 'doctor/patients', component: PatientListComponent },
  { path: 'doctor/list', component: DoctorListComponent }, // New Route
  { path: 'doctor/patients/:id', component: PatientDetailsComponent },
  { path: 'doctor/prescription', component: PrescriptionComponent },

  // Patient
  { path: 'patient/dashboard', component: PatientDashboardComponent },
  { path: 'patient/profile', component: ProfileComponent },
  { path: 'patient/history', component: AppointmentHistoryComponent },

  // Appointments
  { path: 'appointments/list', component: ListAppointmentsComponent },
  { path: 'appointments/new', component: NewAppointmentComponent },
  { path: 'roles', component: RoleComponent }
];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
