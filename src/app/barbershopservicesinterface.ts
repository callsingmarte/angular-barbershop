import { Image } from "./image-gallery/image-gallery"

export enum Gender{
  MALE = 'MALE',
  FEMALE = 'FEMALE'
}

export enum services {
  HAIRCUT = "HAIRCUT",
  RAZOR = "RAZOR",
  DEFINITION = "DEFINITION",
  MACHINECUT = "MACHINECUT",
  MAN = "MAN",
  WOMAN = "WOMAN"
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
