import { Component, Input, OnInit } from '@angular/core';
import { BarberFrame } from '../barber-frame/barber-frame';
import { BarberServices } from '../barber-services/barber-services';
import { Image, ImageGallery } from '../image-gallery/image-gallery';
import { BarberShopService} from '../barbershopservicesinterface';

export enum services {
  HAIRCUT = "HAIRCUT",
  RAZOR = "RAZOR",
  DEFINITION = "DEFINITION",
  MACHINECUT = "MACHINECUT",
  MAN = "MAN",
  WOMAN = "WOMAN"
}

export interface BarbershopBarber{
  id: number;
  profilepic: Image,
  name: string,
  description: string,
  services: BarberShopService[]
  serviceTypes: services[],
  gallery: Image[]
}


@Component({
  imports: [BarberFrame, BarberServices, ImageGallery],
  standalone: true,
  selector: 'app-barber',
  styleUrl: './barber.scss',
  templateUrl: './barber.html',
})
export class Barber implements OnInit {
  readonly Services = services;
  @Input() barber!: BarbershopBarber
  @Input() aligment!: string;
  @Input() picAligment!: string;

  ngOnInit(): void {
    console.log(this.barber);
  } 

}
