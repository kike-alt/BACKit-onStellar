import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsEnum,
} from 'class-validator';
import { AlertDirection } from '../alerts.entity';

export class CreateAlertDto {
  @ApiProperty({
    description: 'Id of the call the alert is attached to',
    example: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  })
  @IsString()
  @IsNotEmpty()
  callId: string;

  @ApiProperty({ description: 'Trading pair to watch', example: 'XLM/USDC' })
  @IsString()
  @IsNotEmpty()
  tokenPair: string;

  @ApiProperty({ description: 'Price that triggers the alert', example: 0.125 })
  @IsNumber()
  @IsPositive()
  targetPrice: number;

  @ApiProperty({
    description: 'Trigger when the price goes above or below the target',
    enum: AlertDirection,
    example: AlertDirection.ABOVE,
  })
  @IsEnum(AlertDirection)
  direction: AlertDirection;
}
