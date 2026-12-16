import { HttpClient } from '@angular/common/http';
import { inject, Injectable} from '@angular/core';
import { BarbershopBarber } from './barber/barber';
import { Observable } from 'rxjs';
import { APP_CONFIG } from './config.token';
import { BarberShopService } from './barbershopservicesinterface';


export interface BarberServicesBarbershop {
    id: number;
    services: BarberShopService;
    barber: BarbershopBarber;
}

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    config = inject(APP_CONFIG); // Automatically available

    constructor(private readonly http: HttpClient){}

    getAllBarbers(): Observable<BarbershopBarber[]> {
        return this.http.get<BarbershopBarber[]>(`${this.config.apiUrl}/barbers`)
    }

    getAllServices(): Observable<BarberShopService[]> {
        return this.http.get<BarberShopService[]>(`${this.config.apiUrl}/services`)
    }

    getBarbersByService(serviceId : number): Observable<BarberServicesBarbershop[]> {
        return this.http.get<BarberServicesBarbershop[]>(`${this.config.apiUrl}/booking-step-2/${serviceId}`)
    }

}