import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { PrescriptionDTO } from 'src/common/dtos/prescription.dto';
import { PrescriptionCreationResult } from 'src/common/interfaces/prescription-creation.result.interface';
import {
  Prescription,
  PrescriptionDocument,
} from 'src/common/mongo/schemas/prescription.schema';

@Injectable()
export class PrescriptionService {
  constructor(
    @InjectModel(Prescription.name)
    private readonly prescriptionModel: Model<PrescriptionDocument>,
  ) {}

  async createPrescription(
    prescriptionData: PrescriptionDTO,
  ): Promise<PrescriptionCreationResult> {
    const existing = await this.prescriptionModel.findOne({
      document: prescriptionData.document,
      near: prescriptionData.near,
      far: prescriptionData.far,
    });

    if (existing) {
      return {
        id: existing._id.toString(),
        isNew: false,
        doc: existing,
      };
    }

    const newPrescription =
      await this.prescriptionModel.create(prescriptionData);
    return {
      id: newPrescription._id.toString(),
      isNew: true,
      doc: newPrescription,
    };
  }
}
