import { AfterViewInit, Component, computed, effect, inject, input, OnInit, output, signal } from '@angular/core';
import { BarbershopServicesService } from '../barbershop-services-service';
import { BarberShopService, Gender } from '../barbershopservicesinterface';
import { firstValueFrom } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ApiService } from '../api-service';

@Component({
  imports: [],
  standalone: true,
  selector: 'app-barbershop-services-component',
  styleUrl: './barbershop-services-component.scss',
  templateUrl: './barbershop-services-component.html',
})
export class BarbershopServicesComponent implements AfterViewInit {

  constructor(private apiService: ApiService)
  {
    this.loadServices()
  }

  viewReady = signal(false);
  canCheckSelected = computed(() => {
    const services = this.barbershopServices().length > 0;
    const hasSelected = this.selectedService() !== null;
    const isViewReady = this.viewReady();
    return services && hasSelected && isViewReady;
  });

  selectedEffect = effect(() => {
    const service = this.selectedService();
    const services = this.barbershopServices();

    if (services.length > 0 && service) {
      this.selectedServiceId.set(service.id);
    }
  });

  readonly Gender = Gender
  readonly genders = Object.values(Gender);

  barbershopServices = signal<BarberShopService[]>([]);
  selectedBarbershopService = output<BarberShopService | null>()
  selectedService = input<BarberShopService | null>()
  selectedServiceId = signal<number | null>(null);

  prevselectedItem : Element | null = null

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

  checkSelectedService(): void{
    const service = this.selectedService();
    console.log("selected service", service);
    if(service != null){
      let element = document.querySelector(`input[value="${service.name}"]`) as HTMLInputElement
      console.log(element);
      if(element){
        if(!element.checked){
          element.checked = true
        }
        let button = element?.closest('button');
        button?.classList.add('selected')
        this.selectedBarbershopService.emit(service)
      }
    }
  }

  getElementToCheck(): HTMLElement | null{
    const service = this.selectedService();
    console.log("selected service", service);
    let element : HTMLElement | null = null
    if(service != null){
      element = document.querySelector(`input[value="${service.id}"]`) as HTMLInputElement
    }    

    return element;
  }


  ngAfterViewInit() {
    const element = this.getElementToCheck()
    console.log("element to check" + element);
    if(element != null){
      this.viewReady.set(true);
    }
  }

  selectService(event : Event, service : BarberShopService) : void {
    if(this.prevselectedItem){
      console.log(this.prevselectedItem.tagName)
      this.prevselectedItem.classList.remove('selected')
    }
    const element = event.target as HTMLElement;
    const button = element.closest('BUTTON')
    const input = button?.querySelector('input')
    console.log("input", input)
    if(button && input){
      button?.classList.add('selected')
      input.checked = true
    }

    if(button && input && this.prevselectedItem == button ){
      console.log('removing class')
      this.prevselectedItem.classList.remove('selected')
      this.selectedBarbershopService.emit(null)
      this.prevselectedItem = null
      input.checked = false
    }else{
      this.selectedBarbershopService.emit(service)
      this.prevselectedItem = button
    }


  }
}
