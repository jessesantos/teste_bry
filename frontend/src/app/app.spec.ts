import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app';
import { RouterTestingModule } from '@angular/router/testing';
import { Router } from '@angular/router';
import { Component } from '@angular/core';

// Mock component for testing routes
@Component({
  template: '<div>Mock Component</div>'
})
class MockComponent { }

describe('AppComponent', () => {
  let router: Router;
  let fixture: any;
  let component: AppComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        AppComponent,
        RouterTestingModule.withRoutes([
          { path: 'companies', component: MockComponent },
          { path: 'employees', component: MockComponent },
          { path: 'clients', component: MockComponent },
          { path: '', redirectTo: '/companies', pathMatch: 'full' }
        ])
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(AppComponent);
    component = fixture.componentInstance;
  });

  it('should create the app', () => {
    expect(component).toBeTruthy();
  });

  it('should have the correct title', () => {
    expect(component.title).toBe('BRY');
  });

  it('should render title in header', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const titleElement = compiled.querySelector('h1');
    expect(titleElement?.textContent).toContain('BRY');
  });

  it('should render navigation menu', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const navLinks = compiled.querySelectorAll('nav a');
    
    // Should have navigation links
    expect(navLinks.length).toBeGreaterThanOrEqual(3);
  });

  it('should have companies link', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const companiesLink = compiled.querySelector('a[routerLink="/companies"]');
    expect(companiesLink).toBeTruthy();
  });

  it('should have employees link', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const employeesLink = compiled.querySelector('a[routerLink="/employees"]');
    expect(employeesLink).toBeTruthy();
  });

  it('should have clients link', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const clientsLink = compiled.querySelector('a[routerLink="/clients"]');
    expect(clientsLink).toBeTruthy();
  });

  it('should have router-outlet', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const routerOutlet = compiled.querySelector('router-outlet');
    expect(routerOutlet).toBeTruthy();
  });

  it('should toggle mobile menu', () => {
    // Initially mobile menu should be closed
    expect(component.mobileMenuOpen).toBeFalsy();
    
    // Toggle mobile menu
    component.toggleMobileMenu();
    expect(component.mobileMenuOpen).toBeTruthy();
    
    // Toggle again
    component.toggleMobileMenu();
    expect(component.mobileMenuOpen).toBeFalsy();
  });

  it('should close mobile menu', () => {
    // Open mobile menu first
    component.mobileMenuOpen = true;
    
    // Close mobile menu
    component.closeMobileMenu();
    expect(component.mobileMenuOpen).toBeFalsy();
  });

  it('should show welcome card when showWelcomeCard is true', () => {
    component.showWelcomeCard = true;
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    const welcomeCard = compiled.querySelector('.bg-gradient-to-r.from-blue-600.to-purple-600');
    expect(welcomeCard).toBeTruthy();
  });

  it('should hide welcome card when showWelcomeCard is false', () => {
    component.showWelcomeCard = false;
    fixture.detectChanges();
    
    const compiled = fixture.nativeElement as HTMLElement;
    const welcomeCard = compiled.querySelector('.bg-gradient-to-r.from-blue-600.to-purple-600');
    expect(welcomeCard).toBeFalsy();
  });

  it('should have footer with copyright information', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const footer = compiled.querySelector('footer');
    expect(footer).toBeTruthy();
    expect(footer?.textContent).toContain('© 2025 Sistema BRY');
  });

  it('should have breadcrumb navigation', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const breadcrumb = compiled.querySelector('nav[aria-label="Breadcrumb"]');
    expect(breadcrumb).toBeTruthy();
  });

  it('should apply correct CSS classes for responsive design', () => {
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    
    // Check for responsive classes
    const header = compiled.querySelector('header');
    expect(header?.className).toContain('bg-gradient-to-r');
    
    const mainContent = compiled.querySelector('main');
    expect(mainContent?.className).toContain('min-h-screen');
  });
});