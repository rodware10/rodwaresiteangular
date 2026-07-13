import { Component, ElementRef, HostListener } from '@angular/core';

@Component({
  standalone: false,
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  isServicesOpen = false;
  isSoftwareOpen = false;
  isConsultingOpen = false;

  constructor(private elementRef: ElementRef<HTMLElement>) {}

  @HostListener('document:click', ['$event'])
  closeOnOutsideClick(event: MouseEvent): void {
    const target = event.target as Node | null;

    if (target && this.elementRef.nativeElement.contains(target)) {
      return;
    }

    this.closeAll();
  }

  @HostListener('document:keydown.escape')
  closeOnEscape(): void {
    this.closeAll();
  }

  toggleServices(event: Event): void {
    event.preventDefault();
    this.isServicesOpen = !this.isServicesOpen;

    if (!this.isServicesOpen) {
      this.closeNestedMenus();
    }
  }

  toggleSoftware(event: Event): void {
    event.preventDefault();
    this.isSoftwareOpen = !this.isSoftwareOpen;
    this.isConsultingOpen = false;
  }

  toggleConsulting(event: Event): void {
    event.preventDefault();
    this.isConsultingOpen = !this.isConsultingOpen;
    this.isSoftwareOpen = false;
  }

  openServices(): void {
    this.isServicesOpen = true;
  }

  openSoftware(): void {
    this.isServicesOpen = true;
    this.isSoftwareOpen = true;
    this.isConsultingOpen = false;
  }

  openConsulting(): void {
    this.isServicesOpen = true;
    this.isConsultingOpen = true;
    this.isSoftwareOpen = false;
  }

  closeServices(): void {
    this.isServicesOpen = false;
    this.closeNestedMenus();
  }

  closeAll(): void {
    this.closeServices();
  }

  private closeNestedMenus(): void {
    this.isSoftwareOpen = false;
    this.isConsultingOpen = false;
  }
}
