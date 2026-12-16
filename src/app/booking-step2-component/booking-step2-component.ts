import { Component, signal } from '@angular/core';
import { BarberServicesBookingComponent } from '../barber-services-booking-component/barber-services-booking-component';
import { ActivatedRoute, Router} from '@angular/router';
import moment, { Moment } from 'moment';
import { BarberShopService } from '../barbershopservicesinterface';
import { ApiService, BarberServicesBarbershop } from '../api-service';
import { firstValueFrom } from 'rxjs';
import { BarbershopBarber } from '../barber/barber';


@Component({
  imports: [BarberServicesBookingComponent],
  selector: 'app-booking-step2-component',
  styleUrl: './booking-step2-component.scss',
  templateUrl: './booking-step2-component.html',
})
export class BookingStep2Component {

  bookingDateSelected! : Moment
  selectedBarbershopService! :BarberShopService
  barbersServices = signal<BarberServicesBarbershop[]>([]);

  constructor(
    private route: ActivatedRoute, 
    private router: Router,
    private apiService: ApiService    
  ) {
  }

  ngOnInit() {
    const serviceParam = this.route.snapshot.queryParams['service'];
    if (!serviceParam) {
      this.router.navigate(['/appointment']);
      return;
    }

    this.selectedBarbershopService = JSON.parse(serviceParam);
    this.bookingDateSelected = moment(this.route.snapshot.queryParams['date']);

    if (!this.selectedBarbershopService?.id) {
      console.error('Service inválido:', this.selectedBarbershopService);
      this.router.navigate(['/appointment']);
      return;
    }
  this.loadBarberServices(this.selectedBarbershopService.id);
  console.log(this.barbersServices())
}   
async loadBarberServices(serviceId: number): Promise<void> {
  try {
    const response = await firstValueFrom(
      this.apiService.getBarbersByService(serviceId)
    );
    
    // DEBUG: ¿Qué es response exactamente?
    console.log('response tipo:', typeof response);
    console.log('es array?', Array.isArray(response));
    console.log('valor:', response);
    
    this.barbersServices.set(response);
  } catch (error) {
    console.error('Error:', error);
    this.barbersServices.set([]);
  }
}

  goToStep3(barber : BarbershopBarber) : void {
     this.router.navigate(
    ['/appointment', { outlets: { appointment: ['step3'] } }],
    { queryParams: {
      service: JSON.stringify(this.selectedBarbershopService),
      date: this.bookingDateSelected,
      barber: JSON.stringify(barber)
    } }
  );
  }
}
