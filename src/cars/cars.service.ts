import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateCarDTO, UpdateCarDto } from './dto';
//import { UpdateCarDTO } from 'src/dto/update-car.dto';
import { Car } from 'src/interfaces/car.interface';
import { v4 as uuid } from 'uuid'

@Injectable()
export class CarsService {
    private cars: Car[] = [ // de interface Car
        {
            id: uuid(),
            brand: 'Hyundai',
            model: 'Venue'
        },
        {
            id: uuid(),
            brand: 'Volskwagen',
            model: 'Gol'
        },
        {
            id: uuid(),
            brand: 'Kia',
            model: 'Rio'
        }
    ]

    findAll() {
        return this.cars
    }

    findOneById(id: string) {
        const car = this.cars.find(car => car.id === id)
        if (!car) {
            throw new NotFoundException(`Car with id '${id}' not found`, 'error in id')
        }
        return car;
    }

    create(createCar: CreateCarDTO) {

        const car: Car = {
            id: uuid(),
            ...createCar
        }

        this.cars.push(car);
        return car;
    }

    update(id: string, updateCarDto: UpdateCarDto) {

        let carDB = this.findOneById(id);

        if (updateCarDto.id && updateCarDto.id !== id)
            throw new BadRequestException(`Car id is not valid inside body`);

        this.cars = this.cars.map(car => {

            if (car.id === id) {
                carDB = { ...carDB, ...updateCarDto, id }
                return carDB;
            }

            return car;
        })

        return carDB;
    }

    delete(id: string) {
        const car = this.findOneById(id);
        this.cars = this.cars.filter(car => car.id !== id);

    }
}
