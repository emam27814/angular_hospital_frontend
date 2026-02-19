// navbar.component.ts
import { Component, HostListener, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthResponse, AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit, OnDestroy {
  isMobileMenuOpen = false;
  activeDropdown: string | null = null;
  screenWidth = 0;
  
  currentUser: AuthResponse | null = null;
  isLoggedIn = false;
  private authSubscription!: Subscription;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.checkScreenWidth();
    
    // Subscribe to auth state changes
    this.authSubscription = this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.isLoggedIn = !!user;
    });
  }

  ngOnDestroy() {
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
  }

  @HostListener('window:resize')
  onResize() {
    this.checkScreenWidth();
    if (this.screenWidth > 992 && this.isMobileMenuOpen) {
      this.isMobileMenuOpen = false;
    }
  }

  checkScreenWidth() {
    this.screenWidth = window.innerWidth;
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
    if (this.isMobileMenuOpen) this.activeDropdown = null;
  }

  toggleDropdown(dropdown: string) {
    if (this.screenWidth <= 992) {
      this.activeDropdown = this.activeDropdown === dropdown ? null : dropdown;
    }
  }

  openDropdown(dropdown: string) {
    if (this.screenWidth > 992) {
      this.activeDropdown = dropdown;
    }
  }

  closeDropdown(dropdown: string) {
    if (this.screenWidth > 992 && this.activeDropdown === dropdown) {
      this.activeDropdown = null;
    }
  }

  logout() {
    this.authService.logout();
    this.isMobileMenuOpen = false;
    this.activeDropdown = null;
  }

  // Role checks using AuthService
  isAdmin(): boolean {
    return this.authService.isAdmin();
  }

  isDoctor(): boolean {
    return this.authService.isDoctor();
  }

  isPatient(): boolean {
    return this.authService.isPatient();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown') && !target.closest('.navbar-toggler')) {
      if (this.screenWidth > 992) {
        this.activeDropdown = null;
      }
    }
  }

  closeMobileMenu() {
    if (this.screenWidth <= 992) {
      this.isMobileMenuOpen = false;
    }
    this.activeDropdown = null;
  }

  getUsername(): string {
    return this.currentUser?.username || 'User';
  }
}