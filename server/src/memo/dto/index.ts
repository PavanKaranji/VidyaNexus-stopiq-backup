import { IsArray, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateMemoDto {
    @IsString()
    @IsNotEmpty()
    title: string;

    @IsString()
    @IsNotEmpty()
    content: string;

    @IsString()
    @IsOptional()
    priority?: string; // 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'

    @IsArray()
    @IsNotEmpty()
    recipientIds: string[];
}
