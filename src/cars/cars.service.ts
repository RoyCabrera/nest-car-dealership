import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class CarsService {
    private cars = [
        {
            id:1,
            brand:'Hyundai',
            model:'Venue'
        },
        {
            id:2,
            brand:'Volskwagen',
            model:'Gol'
        },
        {
            id:3,
            brand:'Kia',
            model:'Rio'
        }
    ]

    findAll(){
        return this.cars
    }

    findOneById(id:number){
        const car = this.cars.find( car => car.id === id)
        if(!car){
            throw new NotFoundException(`Car with id '${id}' not found`)
        }
        return car;
    }
}
