import { PrescriptionDocument } from '../mongo/schemas/prescription.schema';

export interface PrescriptionCreationResult {
  id: string;
  isNew: boolean;
  doc?: PrescriptionDocument;
}
