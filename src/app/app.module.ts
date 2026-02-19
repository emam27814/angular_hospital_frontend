import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


import { AppComponent } from './app.component';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { ManageAppointmentsComponent } from './admin/manage-appointments/manage-appointments.component';
import { ManageDepartmentsComponent } from './admin/manage-departments/manage-departments.component';
import { ManageDoctorsComponent } from './admin/manage-doctors/manage-doctors.component';
import { ManagePatientsComponent } from './admin/manage-patients/manage-patients.component';
import { ListAppointmentsComponent } from './appointments/list-appointments/list-appointments.component';
import { NewAppointmentComponent } from './appointments/new-appointment/new-appointment.component';
import { ForgotPasswordComponent } from './auth/forgot-password/forgot-password.component';
import { LoginComponent } from './auth/login/login.component';
import { PatientDetailsComponent } from './doctor/patient-details/patient-details.component';
import { PatientListComponent } from './doctor/patient-list/patient-list.component';
import { PrescriptionComponent } from './doctor/prescription/prescription.component';
import { ProfileComponent } from './patient/profile/profile.component';
import { AppointmentHistoryComponent } from './patient/appointment-history/appointment-history.component';
import { FooterComponent } from './shared/footer/footer.component';
import { RegisterComponent } from './auth/register/register.component';
import { RoleComponent } from './components/role/role.component';
import { DoctorDashboardComponent } from './doctor/dashboard/dashboard.component';
import { HomeComponent } from './components/home/home.component';
import { AuthInterceptor } from './services/auth_interceptor';
import { NotificationComponent } from './notification/notification.component';
import { Help1Component } from './help1/help1.component';
import { DoctorappointmentComponent } from './doctorappointment/doctorappointment.component';
import { PatientappointmentComponent } from './patientappointment/patientappointment.component';
import { PatientprescriptionComponent } from './patientprescription/patientprescription.component';
import { DoctorProfileComponent } from './doctor-profile/doctor-profile.component';
import { DoctorListComponent } from './doctor/doctor-list/doctor-list.component';



@NgModule({
     declarations: [
          AppComponent,
          DashboardComponent,
          ManageDoctorsComponent,
          ManagePatientsComponent,
          ManageAppointmentsComponent,
          ManageDepartmentsComponent,
          NewAppointmentComponent,
          ListAppointmentsComponent,
          LoginComponent,
          RegisterComponent,
          ForgotPasswordComponent,
          // DoctorDashboardComponent,
          PatientListComponent,
          PatientDetailsComponent,
          PrescriptionComponent,
          DashboardComponent,
          AppointmentHistoryComponent,
          ProfileComponent,
          NavbarComponent, FooterComponent, RoleComponent, HomeComponent, NotificationComponent, Help1Component, DoctorappointmentComponent, PatientappointmentComponent, PatientprescriptionComponent, DoctorProfileComponent, DoctorListComponent

     ],

     imports: [
          BrowserModule,
          AppRoutingModule,
          HttpClientModule,
          ReactiveFormsModule,
          FormsModule
     ],
     providers: [  {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }],
     bootstrap: [AppComponent]
})
export class AppModule { }