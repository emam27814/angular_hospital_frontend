import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  department: string;
  email: string;
  phone: string;
  image: string;
  experience: number;
  qualifications: string[];
  availability: Availability[];
  rating: number;
  totalPatients: number;
  status: 'Available' | 'Busy' | 'On Leave';
  consultationFee: number;
  education: string[];
}

interface Availability {
  day: string;
  slots: TimeSlot[];
}

interface TimeSlot {
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  appointmentType?: 'Regular' | 'Follow-up' | 'Emergency';
}

interface Appointment {
  id: number;
  patientName: string;
  patientAge: number;
  gender: string;
  appointmentTime: string;
  appointmentDate: string;
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'In Progress';
  reason: string;
  type: 'Regular' | 'Follow-up' | 'Emergency';
}

interface StatCard {
  title: string;
  value: number | string;
  icon: string;
  color: string;
  change?: string;
}

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DoctorDashboardComponent implements OnInit {
  // Current Doctor Info
  currentDoctor: Doctor = {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialization: 'Cardiology',
    department: 'Heart Care Center',
    email: 'sarah.johnson@medicare.com',
    phone: '+1 (555) 123-4567',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop',
    experience: 15,
    qualifications: ['MD Cardiology', 'PhD Cardiovascular Science', 'FACC'],
    availability: this.generateAvailability(),
    rating: 4.8,
    totalPatients: 1250,
    status: 'Available',
    consultationFee: 200,
    education: ['Harvard Medical School', 'Johns Hopkins Hospital Fellowship']
  };

  // All Doctors in Hospital
  allDoctors: Doctor[] = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialization: 'Cardiology',
      department: 'Heart Care Center',
      email: 'sarah.johnson@medicare.com',
      phone: '+1 (555) 123-4567',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop',
      experience: 15,
      qualifications: ['MD Cardiology', 'PhD Cardiovascular Science', 'FACC'],
      availability: this.generateAvailability(),
      rating: 4.8,
      totalPatients: 1250,
      status: 'Available',
      consultationFee: 200,
      education: ['Harvard Medical School', 'Johns Hopkins Hospital Fellowship']
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialization: 'Neurology',
      department: 'Neuro Care Unit',
      email: 'michael.chen@medicare.com',
      phone: '+1 (555) 234-5678',
      image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop',
      experience: 12,
      qualifications: ['MD Neurology', 'Board Certified Neurologist'],
      availability: this.generateAvailability(),
      rating: 4.7,
      totalPatients: 980,
      status: 'Busy',
      consultationFee: 180,
      education: ['Stanford University School of Medicine', 'Mayo Clinic Residency']
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      specialization: 'Pediatrics',
      department: 'Child Care Center',
      email: 'emily.rodriguez@medicare.com',
      phone: '+1 (555) 345-6789',
      image: 'https://images.unsplash.com/photo-1594824434340-7e7dfc37cabb?w=400&h=400&fit=crop',
      experience: 10,
      qualifications: ['MD Pediatrics', 'Child Specialist', 'FAAP'],
      availability: this.generateAvailability(),
      rating: 4.9,
      totalPatients: 1500,
      status: 'Available',
      consultationFee: 150,
      education: ['University of California, San Francisco', 'Boston Children\'s Hospital']
    },
    {
      id: 4,
      name: 'Dr. Robert Kim',
      specialization: 'Orthopedics',
      department: 'Bone & Joint Center',
      email: 'robert.kim@medicare.com',
      phone: '+1 (555) 456-7890',
      image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop',
      experience: 18,
      qualifications: ['MD Orthopedics', 'Fellowship in Joint Replacement'],
      availability: this.generateAvailability(),
      rating: 4.6,
      totalPatients: 2100,
      status: 'On Leave',
      consultationFee: 250,
      education: ['Johns Hopkins University', 'Hospital for Special Surgery']
    },
    {
      id: 5,
      name: 'Dr. Lisa Wang',
      specialization: 'Dermatology',
      department: 'Skin Care Clinic',
      email: 'lisa.wang@medicare.com',
      phone: '+1 (555) 567-8901',
      image: 'https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=400&h=400&fit=crop',
      experience: 8,
      qualifications: ['MD Dermatology', 'Cosmetic Dermatology Specialist'],
      availability: this.generateAvailability(),
      rating: 4.5,
      totalPatients: 850,
      status: 'Available',
      consultationFee: 175,
      education: ['Yale School of Medicine', 'Massachusetts General Hospital']
    },
    {
      id: 6,
      name: 'Dr. James Wilson',
      specialization: 'General Surgery',
      department: 'Surgical Department',
      email: 'james.wilson@medicare.com',
      phone: '+1 (555) 678-9012',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop',
      experience: 20,
      qualifications: ['MD Surgery', 'Fellowship in Laparoscopic Surgery'],
      availability: this.generateAvailability(),
      rating: 4.9,
      totalPatients: 3000,
      status: 'Busy',
      consultationFee: 300,
      education: ['University of Pennsylvania', 'Cleveland Clinic']
    },
    {
      id: 7,
      name: 'Dr. Maria Garcia',
      specialization: 'Oncology',
      department: 'Cancer Care Center',
      email: 'maria.garcia@medicare.com',
      phone: '+1 (555) 789-0123',
      image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=400&h=400&fit=crop',
      experience: 14,
      qualifications: ['MD Oncology', 'Radiation Therapy Specialist'],
      availability: this.generateAvailability(),
      rating: 4.7,
      totalPatients: 1100,
      status: 'Available',
      consultationFee: 220,
      education: ['Duke University School of Medicine', 'MD Anderson Cancer Center']
    },
    {
      id: 8,
      name: 'Dr. David Lee',
      specialization: 'Psychiatry',
      department: 'Mental Health Clinic',
      email: 'david.lee@medicare.com',
      phone: '+1 (555) 890-1234',
      image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&h=400&fit=crop',
      experience: 11,
      qualifications: ['MD Psychiatry', 'Addiction Medicine Specialist'],
      availability: this.generateAvailability(),
      rating: 4.6,
      totalPatients: 920,
      status: 'Available',
      consultationFee: 190,
      education: ['Columbia University', 'McLean Hospital']
    }
  ];

  // Today's Appointments
  todaysAppointments: Appointment[] = [
    {
      id: 1,
      patientName: 'John Smith',
      patientAge: 45,
      gender: 'Male',
      appointmentTime: '09:00 AM',
      appointmentDate: new Date().toDateString(),
      status: 'In Progress',
      reason: 'Chest Pain Evaluation',
      type: 'Regular'
    },
    {
      id: 2,
      patientName: 'Mary Johnson',
      patientAge: 32,
      gender: 'Female',
      appointmentTime: '10:30 AM',
      appointmentDate: new Date().toDateString(),
      status: 'Scheduled',
      reason: 'Annual Cardiac Checkup',
      type: 'Regular'
    },
    {
      id: 3,
      patientName: 'Robert Brown',
      patientAge: 58,
      gender: 'Male',
      appointmentTime: '02:00 PM',
      appointmentDate: new Date().toDateString(),
      status: 'Scheduled',
      reason: 'Post-Operation Follow-up',
      type: 'Follow-up'
    },
    {
      id: 4,
      patientName: 'Lisa Davis',
      patientAge: 41,
      gender: 'Female',
      appointmentTime: '03:30 PM',
      appointmentDate: new Date().toDateString(),
      status: 'Scheduled',
      reason: 'Hypertension Management',
      type: 'Regular'
    }
  ];

  // Upcoming Appointments
  upcomingAppointments: Appointment[] = [
    {
      id: 5,
      patientName: 'Thomas Wilson',
      patientAge: 67,
      gender: 'Male',
      appointmentTime: '11:00 AM',
      appointmentDate: new Date(Date.now() + 86400000).toDateString(),
      status: 'Scheduled',
      reason: 'Cardiac Stress Test',
      type: 'Regular'
    },
    {
      id: 6,
      patientName: 'Sarah Miller',
      patientAge: 29,
      gender: 'Female',
      appointmentTime: '03:00 PM',
      appointmentDate: new Date(Date.now() + 172800000).toDateString(),
      status: 'Scheduled',
      reason: 'Heart Palpitations',
      type: 'Emergency'
    }
  ];

  // Statistics Cards
  stats: StatCard[] = [
    { title: 'Total Patients', value: '1,250', icon: 'fas fa-user-injured', color: 'primary', change: '+12%' },
    { title: 'Appointments Today', value: '4', icon: 'fas fa-calendar-check', color: 'success', change: '+2' },
    { title: 'Pending Prescriptions', value: '3', icon: 'fas fa-prescription-bottle', color: 'warning', change: '-1' },
    { title: 'Patient Satisfaction', value: '96%', icon: 'fas fa-smile', color: 'info', change: '+2%' },
    { title: 'Monthly Revenue', value: '$24,580', icon: 'fas fa-dollar-sign', color: 'purple', change: '+8.5%' },
    { title: 'Available Slots', value: '12', icon: 'fas fa-clock', color: 'teal', change: 'This Week' }
  ];

  // Specializations for filter
  specializations: string[] = [
    'All', 'Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 
    'Dermatology', 'General Surgery', 'Oncology', 'Psychiatry'
  ];

  departments: string[] = [
    'All', 'Heart Care Center', 'Neuro Care Unit', 'Child Care Center',
    'Bone & Joint Center', 'Skin Care Clinic', 'Surgical Department',
    'Cancer Care Center', 'Mental Health Clinic'
  ];

  // Filter states
  selectedSpecialization: string = 'All';
  selectedDepartment: string = 'All';
  selectedStatus: string = 'All';
  searchQuery: string = '';

  // View states
  showAllDoctors: boolean = true;
  activeTab: string = 'overview';
  selectedDoctor: Doctor | null = null;

  ngOnInit() {
    console.log('Doctor Dashboard Initialized');
    this.loadDoctorData();
  }

  private loadDoctorData() {
    // In real app, fetch from API
    console.log('Loading doctor data...');
  }

  private generateAvailability(): Availability[] {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const types: ('Regular' | 'Follow-up' | 'Emergency')[] = ['Regular', 'Follow-up', 'Emergency'];
    
    return days.map(day => ({
      day,
      slots: [
        { 
          startTime: '09:00 AM', 
          endTime: '10:00 AM', 
          isAvailable: Math.random() > 0.3,
          appointmentType: types[Math.floor(Math.random() * types.length)]
        },
        { 
          startTime: '10:30 AM', 
          endTime: '11:30 AM', 
          isAvailable: Math.random() > 0.3,
          appointmentType: types[Math.floor(Math.random() * types.length)]
        },
        { 
          startTime: '02:00 PM', 
          endTime: '03:00 PM', 
          isAvailable: Math.random() > 0.3,
          appointmentType: types[Math.floor(Math.random() * types.length)]
        },
        { 
          startTime: '03:30 PM', 
          endTime: '04:30 PM', 
          isAvailable: Math.random() > 0.3,
          appointmentType: types[Math.floor(Math.random() * types.length)]
        }
      ]
    }));
  }

  // Filtered doctors getter
  get filteredDoctors(): Doctor[] {
    return this.allDoctors.filter(doctor => {
      const matchesSpecialization = this.selectedSpecialization === 'All' || 
                                    doctor.specialization === this.selectedSpecialization;
      const matchesDepartment = this.selectedDepartment === 'All' || 
                                doctor.department === this.selectedDepartment;
      const matchesStatus = this.selectedStatus === 'All' || 
                            doctor.status === this.selectedStatus;
      const matchesSearch = this.searchQuery === '' || 
                           doctor.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                           doctor.specialization.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                           doctor.department.toLowerCase().includes(this.searchQuery.toLowerCase());
      
      return matchesSpecialization && matchesDepartment && matchesStatus && matchesSearch;
    });
  }

  // Toggle availability
  toggleAvailability(doctorId: number, dayIndex: number, slotIndex: number) {
    const doctor = this.allDoctors.find(d => d.id === doctorId);
    if (doctor) {
      doctor.availability[dayIndex].slots[slotIndex].isAvailable = 
        !doctor.availability[dayIndex].slots[slotIndex].isAvailable;
    }
  }

  // Update doctor status
  updateStatus(status: 'Available' | 'Busy' | 'On Leave') {
    this.currentDoctor.status = status;
  }

  // View doctor profile
  viewDoctorProfile(doctor: Doctor) {
    this.selectedDoctor = doctor;
    this.activeTab = 'profile';
  }

  // Back to overview
  backToOverview() {
    this.selectedDoctor = null;
    this.activeTab = 'overview';
  }

  // Get status color
  getStatusColor(status: string): string {
    switch(status) {
      case 'Available': return 'success';
      case 'Busy': return 'warning';
      case 'On Leave': return 'secondary';
      default: return 'light';
    }
  }

  // Get appointment type color
  getAppointmentTypeColor(type: string): string {
    switch(type) {
      case 'Emergency': return 'danger';
      case 'Follow-up': return 'info';
      case 'Regular': return 'primary';
      default: return 'secondary';
    }
  }

  // Get next available slot
  getNextAvailableSlot(doctor: Doctor): string {
    for (const availability of doctor.availability) {
      const availableSlot = availability.slots.find(slot => slot.isAvailable);
      if (availableSlot) {
        return `${availability.day} ${availableSlot.startTime}`;
      }
    }
    return 'No slots available';
  }

  // Start appointment
  startAppointment(appointment: Appointment) {
    appointment.status = 'In Progress';
    console.log('Starting appointment:', appointment);
  }

  // Complete appointment
  completeAppointment(appointment: Appointment) {
    appointment.status = 'Completed';
    console.log('Completed appointment:', appointment);
  }

  // Calculate experience level
  getExperienceLevel(experience: number): string {
    if (experience > 15) return 'Senior';
    if (experience > 8) return 'Experienced';
    return 'Junior';
  }
}
