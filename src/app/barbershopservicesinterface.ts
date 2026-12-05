import { Image } from "./image-gallery/image-gallery"

export enum Gender{
  MALE = 'MALE',
  FEMALE = 'FEMALE'
}

export enum services {
  HAIRCUT,
  RAZOR,
  DEFINITION,
  MACHINECUT,
  MAN,
  WOMAN
}

export interface BarberShopService{
  id: number
  img : Image
  types: services[]
  name: string
  description: string
  time: number
  price: number
  gender: Gender
}


export interface Barbershopservicesinterface {

    getBarbershopListOfServices() : BarberShopService[];
}
