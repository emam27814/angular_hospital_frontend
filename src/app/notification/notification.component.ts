import { Component, OnInit } from '@angular/core';

interface Notification {
  id: number;
  type: 'doctor' | 'patient' | 'message';
  title: string;
  description: string;
  time: string;
  read: boolean;
}

@Component({
  selector: 'app-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss']
})
export class NotificationComponent implements OnInit {

  notifications: Notification[] = [];

  ngOnInit(): void {
    this.loadNotifications();
  }

  loadNotifications() {
    this.notifications = [
      {
        id: 1,
        type: 'doctor',
        title: 'New Appointment',
        description: 'Dr. Ahmed has a new appointment request.',
        time: '5 minutes ago',
        read: false
      },
      {
        id: 2,
        type: 'patient',
        title: 'New Patient Registered',
        description: 'A new patient has registered in Cardiology.',
        time: '20 minutes ago',
        read: false
      },
      {
        id: 3,
        type: 'message',
        title: 'Message from Doctor',
        description: 'Dr. Rahman: Please approve my leave request.',
        time: '1 hour ago',
        read: true
      }
    ];
  }

  markAsRead(notification: Notification) {
    notification.read = true;
  }

  getIcon(type: string): string {
    switch (type) {
      case 'doctor': return 'fa-user-md';
      case 'patient': return 'fa-procedures';
      case 'message': return 'fa-envelope';
      default: return 'fa-bell';
    }
  }
}
