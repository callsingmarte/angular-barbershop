import { Component, Input, input, OnInit } from '@angular/core';
import { BarberFrame } from '../barber-frame/barber-frame';
import { BarberServices } from '../barber-services/barber-services';
import { Image, ImageGallery } from '../image-gallery/image-gallery';

export enum services {
  HAIRCUT,
  RAZOR,
  DEFINITION,
  MACHINECUT,
  MAN,
  WOMAN
}

export interface BarbershopBarber{
  id: number;
  profilepic: Image,
  name: string,
  description: string,
  barberServices?: services[]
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
