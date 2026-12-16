import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { Menu } from '../menu/menu';
import { Footer } from '../footer/footer';
import { Router } from '@angular/router';
import { BarberShopService, Gender } from '../barbershopservicesinterface';
import { ApiService } from '../api-service';
import { firstValueFrom } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BarberServicesBookingComponent } from '../barber-services-booking-component/barber-services-booking-component';


@Component({
  imports: [Menu, Footer, BarberServicesBookingComponent],
  selector: 'app-services',
  styleUrl: './services.scss',
  templateUrl: './services.html',
})
export class Services{

  constructor(
    private router : Router,
    private apiService: ApiService,
  ){
    this.loadServices();
  }

  readonly Gender = Gender
  readonly genders = Object.values(Gender);

  barbershopServices = signal<BarberShopService[]>([]);

  async loadServices(): Promise<void> {
    try {
      this.barbershopServices.set(await firstValueFrom(
        this.apiService.getAllServices().pipe(takeUntilDestroyed())
      ));
    } catch (error) {
      console.error('Error:', error);
      this.barbershopServices.set([]);
    }
  }

  ngAfterViewInit(): void{
    console.log("vista cargada:", this.barbershopServices())
  }

  goToAppointment(service : BarberShopService): void{
    this.router.navigate(['/appointment'],
    { queryParams: { service: JSON.stringify(service) } }
    )
  }
}
