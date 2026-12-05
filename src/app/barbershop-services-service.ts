import { Service } from '@angular/core';
import { BarberShopService, Barbershopservicesinterface, Gender } from './barbershopservicesinterface';
import { services } from './barber/barber';

@Service()
export class BarbershopServicesService implements Barbershopservicesinterface {

  getBarbershopListOfServices() : BarberShopService[] {
    return [
      {
        id: 1,
        img: {
          path: '/images/Haircut-service.png',
          alt: 'haircut service'
        },
        types: [services.HAIRCUT, services.MAN],
        name: 'Gentleman haircut',
        description: 'Classic and modern styles tailored for men.',
        time: 30,
        price: 11,
        gender: Gender.MALE
      },
      {
        id: 2,
        img: {
          path: '/images/Shave-service.png',
          alt: 'shaving service'
        },
        description: 'This service requires a high level of skill and experience from the barber to ensure safety and a comfortable experience for the client.',
        types: [services.MACHINECUT, services.RAZOR, services.MAN],
        name: 'shave',
        time: 30,
        price: 10,
        gender: Gender.MALE
      },
      {
        id: 3,
        img: {
          path: '/images/razorCut-service.png',
          alt: 'razor cut service'
        },
        description: ': A traditional, close shave using a straight razor for a smooth finish.',
        types: [services.RAZOR, services.MAN],
        name: 'Razor cut',
        time: 30,
        price: 15,
        gender: Gender.MALE
      },
      {
        id: 4,
        img: {
          path: '/images/kidHaircut-service.png',
          alt: 'kid haircut service'
        },
        description: 'Grooming services designed for younger clients.',
        types: [services.HAIRCUT, services.MAN],
        name: 'Kid haircut',
        time: 30,
        price: 10,
        gender: Gender.MALE
      },
      {
        id: 5,
        img: {
          path: '/images/femaleHaircut-service.png',
          alt: 'female haircut service'
        },
        description: 'Styling and cutting options for women.',
        types: [services.HAIRCUT, services.WOMAN],
        name: 'Female haircut',
        time: 30,
        price: 10,
        gender: Gender.FEMALE
      },
      {
        id: 6,
        img: {
          path: '/images/femaleHaircut-service.png',
          alt: 'female haircut service'
        },
        description: 'Styling and cutting options for women.',
        types: [services.HAIRCUT, services.WOMAN],
        name: 'Female haircut',
        time: 30,
        price: 10,
        gender: Gender.FEMALE
      }
    ]
  }

}
