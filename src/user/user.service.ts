import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { DoctorDTO } from 'src/common/dtos/doctor.dto';
import { UserDTO } from 'src/common/dtos/user.dto';
import { Doctor, DoctorDocument } from 'src/common/mongo/schemas/doctor.schema';
import { User, UserDocument } from 'src/common/mongo/schemas/user.schema';
import { hashPassword } from 'src/common/utils/password.utils';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    @InjectModel(Doctor.name)
    private readonly doctorModel: Model<DoctorDocument>,
  ) {}

  async findAllUsers() {
    return this.userModel.find().exec();
  }

  async findAllDoctors() {
    return this.doctorModel.find().exec();
  }

  async findUserByEmail(email: string): Promise<User> {
    return this.userModel.findOne({ email: email }).exec();
  }

  async findUserByUsername(username: string): Promise<User> {
    return this.userModel.findOne({ username: username }).exec();
  }

  async createUser(userData: UserDTO): Promise<UserDocument> {
    const hashedPassword = await hashPassword(userData.password);
    const newUser = new this.userModel({
      ...userData,
      password: hashedPassword,
    });

    return newUser.save();
  }

  async createDoctor(doctorData: DoctorDTO): Promise<DoctorDocument> {
    const newDoctor = new this.doctorModel({
      ...doctorData,
    });

    return await newDoctor.save();
  }

  async deleteUser(userId: string) {
    try {
      const result = await this.userModel.findByIdAndDelete(userId);
      if (!result) {
        throw new Error('User not found');
      }
      return result;
    } catch (error) {
      throw new Error(`Error deleting user: ${error.message}`);
    }
  }

  async deleteDoctor(doctorId: string) {
    try {
      const result = await this.doctorModel.findByIdAndDelete(doctorId);
      if (!result) {
        throw new Error('User not found');
      }
      return result;
    } catch (error) {
      throw new Error(`Error deleting user: ${error.message}`);
    }
  }
}
