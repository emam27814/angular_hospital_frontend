import { Component, OnInit } from '@angular/core';

interface HelpItem {
  id: number;
  category: string;
  title: string;
  description: string;
  time?: string;
}

@Component({
  selector: 'app-help1',
  templateUrl: './help1.component.html',
  styleUrls: ['./help1.component.scss']
})
export class Help1Component implements OnInit {

  helpMessages: HelpItem[] = [];
  faqList: HelpItem[] = [];

  ngOnInit(): void {
    this.loadHelpMessages();
    this.loadFaq();
  }

  loadHelpMessages() {
    this.helpMessages = [
      {
        id: 1,
        category: 'Security',
        title: 'Password Recovery Request',
        description: 'Admin requested a password reset for user: admin@hospital.com',
        time: '10 minutes ago'
      },
      {
        id: 2,
        category: 'Account',
        title: 'Account Locked',
        description: 'Multiple failed login attempts detected.',
        time: '1 hour ago'
      }
    ];
  }

  loadFaq() {
    this.faqList = [
      {
        id: 1,
        category: 'Login',
        title: 'How to reset admin password?',
        description: 'Go to Settings → Security → Reset Password.'
      },
      {
        id: 2,
        category: 'Doctor',
        title: 'How to approve a doctor account?',
        description: 'Navigate to Doctor Management → Pending Approval.'
      },
      {
        id: 3,
        category: 'Patient',
        title: 'How to delete a patient record?',
        description: 'Open patient details and click Delete (admin only).'
      }
    ];
  }
}
