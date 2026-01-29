import { Body, Controller, Delete, Get, Param, ParseIntPipe, ParseUUIDPipe, Patch, Post } from '@nestjs/common';
import { CarsService } from './cars.service';
import { CreateCarDTO } from 'src/cars/dto/create-car.dto';
import { UpdateCarDto } from 'src/cars/dto/update-car.dto';

@Controller('cars')
export class CarsController {
    //private cars = ['Hyundai','Toyota','Jeep']

    constructor(
        private readonly carsService: CarsService
    ) { }

    @Get()
    getAllCars() {
        return this.carsService.findAll();
    }

    @Get(':id')
    getCaryById(@Param('id', new ParseUUIDPipe({ version: '4' })) id: string) {

        console.log({ id });
        return this.carsService.findOneById(id)
    }

    @Post()
    //@UsePipes(ValidationPipe) // se usara en globalPipe
    createCar(@Body() createCarDto: CreateCarDTO) {

        return this.carsService.create(createCarDto)

    }

    @Patch('/:id')
    updateCar(@Param('id', ParseUUIDPipe) id: string, @Body() updateCarDTO: UpdateCarDto) {

        return this.carsService.update(id, updateCarDTO);
    }

    @Delete('/:id')
    deleteCar(@Param('id', ParseUUIDPipe) id: string) {
        return this.carsService.delete(id);
    }

}
