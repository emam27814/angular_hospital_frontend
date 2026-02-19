import { Component } from '@angular/core';

@Component({
  selector: 'app-new-appointment',
  templateUrl: './new-appointment.component.html',
  styleUrls: ['./new-appointment.component.scss']
})
export class NewAppointmentComponent {

  doctors = [
    "Dr. Kamal Hossain - Cardiology",
    "Dr. Samira Rahman - Gynecology",
    "Dr. Hasan Ali - Orthopedics",
    "Dr. Enamul Haque - Dermatology",
    "Dr. Naim Chowdhury - ENT",
    "Dr. Sofia Islam - Pediatrics"
  ];

  departments = [
    "Cardiology",
    "Gynecology",
    "Orthopedics",
    "Dermatology",
    "ENT",
    "Neurology",
    "Pediatrics",
    "Surgery"
  ];

  appointment = {
    patient: "",
    doctor: "",
    department: "",
    date: "",
    time: "",
    problem: ""
  };

  submitAppointment() {
    console.log("New Appointment Added:", this.appointment);

    alert("Appointment Successfully Booked!");

    // Reset
    this.appointment = {
      patient: "",
      doctor: "",
      department: "",
      date: "",
      time: "",
      problem: ""
    };
  }

}
