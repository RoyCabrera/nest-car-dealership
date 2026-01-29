import { IsOptional, IsString, MinLength } from "class-validator";


export class CreateCarDTO {


    @IsString()
    @IsOptional()
    readonly brand: string;

    @IsString()
    @IsOptional()
    @MinLength(5, {
        message: 'la propiedad model tiene que tener 5 o mas caracteres'
    })
    readonly model: string;
}