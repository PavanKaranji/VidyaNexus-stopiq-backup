import { IsNotEmpty, IsString } from 'class-validator';

export class CreateOrganizationDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsString()
    @IsNotEmpty()
    code: string;
}

export class UpdateOrganizationDto {
    @IsString()
    name?: string;

    @IsString()
    code?: string;
}
