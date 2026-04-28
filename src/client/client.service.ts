import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BenefitClientDTO } from 'src/common/dtos/benefit-client.dto';
import { ClientDTO } from 'src/common/dtos/client.dto';
import {
  BenefitClient,
  BenefitClientDocument,
} from 'src/common/mongo/schemas/benefit-client.schema';
import { Client, ClientDocument } from 'src/common/mongo/schemas/client.schema';

@Injectable()
export class ClientService {
  constructor(
    @InjectModel(Client.name)
    private readonly clientModel: Model<ClientDocument>,
    @InjectModel(BenefitClient.name)
    private readonly benefitClientModel: Model<BenefitClientDocument>,
  ) {}

  async findAllClients(): Promise<Client[]> {
    return this.clientModel.find().exec();
  }

  async findAllBenefitClients(): Promise<BenefitClient[]> {
    return this.benefitClientModel.find().exec();
  }

  async findClientByDocument(document: string): Promise<Client> {
    return this.clientModel.findOne({ document: document }).exec();
  }

  async findClientsByName(name: string, lastName: string): Promise<Client[]> {
    return this.clientModel.find({ name: name, lastName: lastName });
  }

  async findClientsByAddress(address: string): Promise<Client[]> {
    return this.clientModel.find({ address: address });
  }

  async findClientsByPhoneNumber(phoneNumber: number): Promise<Client[]> {
    return this.clientModel.find({ phoneNumber: phoneNumber }).exec();
  }

  async createClient(clientData: ClientDTO): Promise<ClientDocument> {
    const existingClient = await this.clientModel.findOne({
      document: clientData.document,
    });

    if (existingClient) {
      throw new Error('Client already exists');
    }

    const newClient = new this.clientModel({
      ...clientData,
    });

    return await newClient.save();
  }
  async createBenefitClient(
    benefitClientData: BenefitClientDTO,
  ): Promise<BenefitClientDocument> {
    const newBenefitClient = new this.benefitClientModel({
      ...benefitClientData,
    });

    return await newBenefitClient.save();
  }

  async deleteUsingId(id: string): Promise<void> {
    await this.clientModel.findByIdAndDelete(id);
  }

  async deleteBenefitUsingId(id: string): Promise<void> {
    await this.benefitClientModel.findByIdAndDelete(id);
  }
}
