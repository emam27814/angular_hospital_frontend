import { Component } from '@angular/core';

@Component({
  selector: 'app-prescription',
  templateUrl: './prescription.component.html',
  styleUrls: ['./prescription.component.scss']
})
export class PrescriptionComponent {

  doctors = [
    {
      name: 'Dr. Mahmud Hasan',
      specialty: 'Cardiologist',
      image: 'https://www.shutterstock.com/image-photo/bangladeshi-doctor-hospital-office-blue-260nw-2355964709.jpg',
      availability: [
        { day: 'Sunday', time: '10:00 AM - 2:00 PM' },
        { day: 'Tuesday', time: '9:00 AM - 1:00 PM' },
        { day: 'Thursday', time: '11:00 AM - 4:00 PM' }
      ]
    },
    {
      name: 'Dr. Amena Akter',
      specialty: 'Neurologist',
      image: 'https://www.praavahealth.com/media-images/l_yeyk2Sd_-PkwUYYAksaewIXck=/51/fill-500x666-c0/Taslima.png',
      availability: [
        { day: 'Monday', time: '8:00 AM - 12:00 PM' },
        { day: 'Wednesday', time: '10:00 AM - 3:00 PM' },
        { day: 'Friday', time: '9:00 AM - 2:00 PM' }
      ]
    },
    {
      name: 'Dr. Saiful Islam',
      specialty: 'Orthopedic Specialist',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1Nd0vrIQvdFUshZrwIezO25TE1RU_97F4NBOPvGIIokyDMpc5drMczcgjGEQS8_-oPQ8&usqp=CAU',
      availability: [
        { day: 'Sunday', time: '2:00 PM - 6:00 PM' },
        { day: 'Tuesday', time: '10:00 AM - 2:00 PM' },
        { day: 'Saturday', time: '9:00 AM - 12:00 PM' }
      ]
    },
    {
      name: 'Dr. Monir Hossen',
      specialty: 'Child Specialist',
      image: 'https://img.freepik.com/free-photo/portrait-mature-therapist-sitting-table-looking-camera_1098-18156.jpg?semt=ais_incoming&w=740&q=80',
      availability: [
        { day: 'Sunday', time: '2:00 PM - 6:00 PM' },
        { day: 'Tuesday', time: '10:00 AM - 2:00 PM' },
        { day: 'Saturday', time: '9:00 AM - 12:00 PM' }
      ]
    },
    {
      name: 'Dr. Imam Hossain',
      specialty: 'ENT Specialist',
      image: 'https://media.licdn.com/dms/image/v2/D5612AQGb7zpzltcNuw/article-cover_image-shrink_600_2000/article-cover_image-shrink_600_2000/0/1715968818201?e=2147483647&v=beta&t=H2fTvMLRDwL7QFkiJMUXyeyEggLoskCueHcPqKRJ48E',
      availability: [
        { day: 'Sunday', time: '2:00 PM - 6:00 PM' },
        { day: 'Tuesday', time: '10:00 AM - 2:00 PM' },
        { day: 'Saturday', time: '9:00 AM - 12:00 PM' }
      ]
    },
    {
      name: 'Dr. Hafizur Rahman',
      specialty: 'Urologist',
      image: 'https://www.doctorbangladesh.com/wp-content/uploads/2025/10/Dr.-Abdur-Rahim.jpg',
      availability: [
        { day: 'Sunday', time: '2:00 PM - 6:00 PM' },
        { day: 'Tuesday', time: '10:00 AM - 2:00 PM' },
        { day: 'Saturday', time: '9:00 AM - 12:00 PM' }
      ]
    },
    {
      name: 'Dr. Kazi Mahadi',
      specialty: 'Psychiatrist',
      image: 'https://bdspecializedhospital.com/storage/app/public/media/1610435407.jpg',
      availability: [
        { day: 'Sunday', time: '2:00 PM - 6:00 PM' },
        { day: 'Tuesday', time: '10:00 AM - 2:00 PM' },
        { day: 'Saturday', time: '9:00 AM - 12:00 PM' }
      ]
    }

  ];

}
