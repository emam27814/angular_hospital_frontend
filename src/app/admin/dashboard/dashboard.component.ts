import { Component, OnInit } from '@angular/core';

interface Appointment {
  patientName: string;
  doctorName: string;
  department: string;
  time: string;
  status: string;
  patientAvatar: string;
}

interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  department: string;
  doctor: string;
  status: string;
  avatar: string;
  admissionDate: string;
}

interface EmergencyAlert {
  title: string;
  description: string;
  time: string;
  priority: 'critical' | 'high' | 'medium';
}

interface StatCard {
  title: string;
  value: string;
  change: string;
  trend: 'positive' | 'negative';
  icon: string;
  color: string;
}

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  isSidebarCollapsed = false;
  activeDropdown: string | null = null;
  currentView = 'overview';

  // Statistics Data
  statsCards: StatCard[] = [
    {
      title: 'Total Patients',
      value: '1,247',
      change: '+12%',
      trend: 'positive',
      icon: 'fas fa-user-injured',
      color: 'primary'
    },
    {
      title: 'Active Doctors',
      value: '84',
      change: '+5%',
      trend: 'positive',
      icon: 'fas fa-user-md',
      color: 'success'
    },
    {
      title: 'Today\'s Appointments',
      value: '156',
      change: '-3%',
      trend: 'negative',
      icon: 'fas fa-calendar-check',
      color: 'warning'
    },
    {
      title: 'Monthly Revenue',
      value: '$124.8K',
      change: '+18%',
      trend: 'positive',
      icon: 'fas fa-dollar-sign',
      color: 'info'
    },
    {
      title: 'Available Beds',
      value: '42',
      change: '-8%',
      trend: 'negative',
      icon: 'fas fa-bed',
      color: 'secondary'
    },
    {
      title: 'Staff Members',
      value: '186',
      change: '+4%',
      trend: 'positive',
      icon: 'fas fa-users',
      color: 'danger'
    }
  ];

  recentAppointments: Appointment[] = [
    {
      patientName: 'John Smith',
      doctorName: 'Michael Chen',
      department: 'Cardiology',
      time: '10:00 AM',
      status: 'confirmed',
      patientAvatar: '/assets/avatars/patient1.jpg'
    },
    {
      patientName: 'Emma Wilson',
      doctorName: 'Sarah Johnson',
      department: 'Pediatrics',
      time: '10:30 AM',
      status: 'pending',
      patientAvatar: '/assets/avatars/patient2.jpg'
    },
    {
      patientName: 'Robert Brown',
      doctorName: 'David Lee',
      department: 'Orthopedics',
      time: '11:00 AM',
      status: 'confirmed',
      patientAvatar: '/assets/avatars/patient3.jpg'
    },
    {
      patientName: 'Lisa Garcia',
      doctorName: 'Maria Rodriguez',
      department: 'Dermatology',
      time: '11:30 AM',
      status: 'cancelled',
      patientAvatar: '/assets/avatars/patient4.jpg'
    },
    {
      patientName: 'James Wilson',
      doctorName: 'Robert Taylor',
      department: 'Neurology',
      time: '02:00 PM',
      status: 'confirmed',
      patientAvatar: '/assets/avatars/patient5.jpg'
    }
  ];

  recentPatients: Patient[] = [
    {
      id: 'P-1001',
      name: 'Alice Johnson',
      age: 45,
      gender: 'Female',
      department: 'Cardiology',
      doctor: 'Michael Chen',
      status: 'stable',
      avatar: '/assets/avatars/patient5.jpg',
      admissionDate: '2024-01-15'
    },
    {
      id: 'P-1002',
      name: 'James Wilson',
      age: 32,
      gender: 'Male',
      department: 'Neurology',
      doctor: 'Sarah Kim',
      status: 'critical',
      avatar: '/assets/avatars/patient6.jpg',
      admissionDate: '2024-01-14'
    },
    {
      id: 'P-1003',
      name: 'Sophia Martinez',
      age: 28,
      gender: 'Female',
      department: 'Pediatrics',
      doctor: 'Robert Taylor',
      status: 'recovering',
      avatar: '/assets/avatars/patient7.jpg',
      admissionDate: '2024-01-13'
    },
    {
      id: 'P-1004',
      name: 'William Davis',
      age: 67,
      gender: 'Male',
      department: 'Oncology',
      doctor: 'Jennifer Brown',
      status: 'stable',
      avatar: '/assets/avatars/patient8.jpg',
      admissionDate: '2024-01-12'
    },
    {
      id: 'P-1005',
      name: 'Olivia Wilson',
      age: 34,
      gender: 'Female',
      department: 'Gynecology',
      doctor: 'Emily Clark',
      status: 'recovering',
      avatar: '/assets/avatars/patient9.jpg',
      admissionDate: '2024-01-11'
    }
  ];

  emergencyAlerts: EmergencyAlert[] = [
    {
      title: 'Cardiac Arrest - ER',
      description: 'Patient: John Smith, Room: ER-3',
      time: '2 minutes ago',
      priority: 'critical'
    },
    {
      title: 'Trauma Case - Arriving',
      description: 'Ambulance ETA: 5 minutes',
      time: '5 minutes ago',
      priority: 'high'
    },
    {
      title: 'ICU Bed Shortage',
      description: 'Only 2 beds available',
      time: '15 minutes ago',
      priority: 'medium'
    }
  ];

  departments = [
    { name: 'Cardiology', patients: 234, doctors: 12, occupancy: '85%' },
    { name: 'Neurology', patients: 187, doctors: 8, occupancy: '78%' },
    { name: 'Pediatrics', patients: 156, doctors: 10, occupancy: '72%' },
    { name: 'Orthopedics', patients: 198, doctors: 9, occupancy: '82%' },
    { name: 'Oncology', patients: 123, doctors: 7, occupancy: '68%' }
  ];

  ngOnInit() {
    // Initialize any data or services here
  }

  toggleSidebar() {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  toggleDropdown(dropdown: string) {
    this.activeDropdown = this.activeDropdown === dropdown ? null : dropdown;
  }

  setView(view: string) {
    this.currentView = view;
  }

  getEmergencyIcon(priority: string): string {
    switch (priority) {
      case 'critical': return 'fas fa-exclamation-triangle';
      case 'high': return 'fas fa-ambulance';
      case 'medium': return 'fas fa-bed';
      default: return 'fas fa-info-circle';
    }
  }

  getPriorityColor(priority: string): string {
    switch (priority) {
      case 'critical': return 'critical';
      case 'high': return 'high';
      case 'medium': return 'medium';
      default: return '';
    }
  }

  quickAction(action: string) {
    console.log(`Quick action: ${action}`);
    // Implement quick action logic
  }
}