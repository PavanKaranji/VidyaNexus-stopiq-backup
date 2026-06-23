import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class CreateClassPostDto {
    @IsString()
    @IsNotEmpty()
    classSectionId: string;

    @IsString()
    @IsNotEmpty()
    content: string;

    @IsOptional()
    @IsString()
    mediaUrl?: string;
}
