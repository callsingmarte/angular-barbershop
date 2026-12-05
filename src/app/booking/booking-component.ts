import { Component, OnInit } from '@angular/core';
import { BarbershopServicesComponent } from '../barbershop-services-component/barbershop-services-component';
import { Calendar } from '../calendar/calendar';
import { ActivatedRoute, Router } from '@angular/router';
import { BarberShopService } from '../barbershopservicesinterface';
import { Moment } from 'moment';
import { isEmpty } from 'rxjs';

@Component({
  imports: [BarbershopServicesComponent, Calendar],
  selector: 'app-booking-component',
  styleUrl: './booking-component.scss',
  templateUrl: './booking-component.html',
})
export class BookingComponent implements OnInit{

  constructor(private router : Router, private route : ActivatedRoute){
  }

  selectedBarbershopService : BarberShopService | null = null
  bookingDateSelected : Moment | null = null

  ngOnInit(): void {
    const service = this.route.snapshot.queryParams['service'];
    if(service){
      this.selectedBarbershopService = JSON.parse(service)
    }
  }

  goToStep2() : void {
     this.router.navigate(
    ['/appointment', { outlets: { appointment: ['step2'] } }],
    { queryParams: { service: JSON.stringify(this.selectedBarbershopService), date: this.bookingDateSelected } }
  );
  }

}
