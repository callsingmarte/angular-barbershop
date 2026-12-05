import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, inject, OnInit, ViewChild } from '@angular/core';
import { Menu } from '../menu/menu';
import { Footer } from '../footer/footer';
import { Barber, BarbershopBarber } from '../barber/barber';
import { ApiService } from '../api-service';
import { firstValueFrom } from 'rxjs';

@Component({
  imports: [Menu, Footer, Barber],
  selector: 'app-about-us',
  styleUrl: './about-us.scss',
  templateUrl: './about-us.html',
})
export class AboutUs implements OnInit, AfterViewInit{

  @ViewChild('title') title!: ElementRef<HTMLElement>;

    constructor(
    private apiService: ApiService,
    private cdr: ChangeDetectorRef
  ) {}
  barbers :  BarbershopBarber[] | null = null

  ngOnInit(): void {
    this.loadBarbers();
  }

  async loadBarbers(): Promise<void> {
    try {
      this.barbers = await firstValueFrom(this.apiService.getAllBarbers());
       this.cdr.detectChanges();
      console.log('Barberos cargados:', this.barbers);
    } catch (error) {
      console.error('Error:', error);
      this.barbers = [];
    }
  }

  

  ngAfterViewInit(): void {
    console.log("vista cargada:", this.barbers)
    setTimeout(() =>
      this.title.nativeElement.scrollIntoView({behavior: 'smooth', block: 'center'})
    , 2000);
  }

}
