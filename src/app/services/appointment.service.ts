import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  // Patient appointments (Legacy/Admin)
  getAppointmentsByPatient(patientId: number): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.baseUrl}/appointments/patient/${patientId}`
    );
  }

  // LOGGED-IN Patient appointments
  getMyAppointments(): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.baseUrl}/appointments/patient/my-appointments`
    );
  }

  // Create appointment (patient books - auto patient resolution)
  createAppointment(data: any): Observable<any> {
    return this.http.post(
      `${this.baseUrl}/appointments`,
      data
    );
  }

  // Get doctors
  getDoctors(): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.baseUrl}/appointments/doctors`
    );
  }

  // Doctor appointments (Legacy/Admin)
  getAppointmentsByDoctor(doctorId: number) {
    return this.http.get<any[]>(
      `${this.baseUrl}/appointments/doctor/${doctorId}`
    );
  }

  // LOGGED-IN Doctor appointments
  getMyDoctorAppointments() {
    return this.http.get<any[]>(
      `${this.baseUrl}/appointments/doctor/my-appointments`
    );
  }

  // Doctor updates status
  updateStatus(id: number, status: string): Observable<any> {
    return this.http.put(
      `${this.baseUrl}/appointments/${id}/status?status=${status}`,
      {}
    );
  }
}
