import { IsString, IsNotEmpty, IsOptional, IsDateString } from 'class-validator';

export class CreateEventDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsOptional()
    @IsString()
    description?: string;

    @IsDateString()
    @IsNotEmpty()
    eventDate: string;

    @IsOptional()
    @IsDateString()
    endDate?: string;
}
