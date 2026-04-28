import { Body, Controller, Post } from '@nestjs/common';
import { PrescriptionService } from './prescription.service';
import { PrescriptionCreationResult } from 'src/common/interfaces/prescription-creation.result.interface';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { PrescriptionDTO } from 'src/common/dtos/prescription.dto';

@ApiTags('Prescripciones')
@Controller('prescription')
export class PrescriptionController {
  constructor(private readonly prescriptionService: PrescriptionService) {}

  @Post('new')
  @ApiOperation({ summary: 'Crear una nueva receta/prescripción' })
  @ApiResponse({
    status: 201,
    description: 'Prescripción creada exitosamente',
    type: PrescriptionDTO,
  })
  @ApiResponse({
    status: 400,
    description: 'Datos no válidos',
  })
  async createPrescription(
    @Body() prescriptionData: PrescriptionDTO,
  ): Promise<PrescriptionCreationResult> {
    return await this.prescriptionService.createPrescription(prescriptionData);
  }
}
