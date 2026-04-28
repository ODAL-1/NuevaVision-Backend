import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { ArticleDTO } from 'src/common/dtos/article.dto';
import { FrameDTO } from 'src/common/dtos/frame.dto';
import { GroupDTO } from 'src/common/dtos/group.dto';
import { LensesDTO } from 'src/common/dtos/lenses.dto';
import { TreatmentDTO } from 'src/common/dtos/treatment.dto';
import { UpdateArticleDTO } from 'src/common/dtos/update-article.dto';
import {
  Accessory,
  AccessoryDocument,
} from 'src/common/mongo/schemas/accessory.schema';
import {
  Article,
  ArticleDocument,
} from 'src/common/mongo/schemas/article.schema';
import {
  ContactLenses,
  ContactLensesDocument,
} from 'src/common/mongo/schemas/contact-lenses.schema';
import { Frame, FrameDocument } from 'src/common/mongo/schemas/frame.schema';
import { Group, GroupDocument } from 'src/common/mongo/schemas/group.schema';
import {
  HearingAid,
  HearingAidDocument,
} from 'src/common/mongo/schemas/hearing-aid.schema';
import { Lenses, LensesDocument } from 'src/common/mongo/schemas/lenses.schema';
import {
  Service,
  ServiceDocument,
} from 'src/common/mongo/schemas/service.schema';
import {
  Treatment,
  TreatmentDocument,
} from 'src/common/mongo/schemas/treatment.schema';

@Injectable()
export class ArticleService {
  constructor(
    @InjectModel(Article.name)
    private readonly articleModel: Model<ArticleDocument>,
    @InjectModel(Lenses.name)
    private readonly lensesModel: Model<LensesDocument>,
    @InjectModel(Frame.name)
    private readonly frameModel: Model<FrameDocument>,
    @InjectModel(ContactLenses.name)
    private readonly contactLensesModel: Model<ContactLensesDocument>,
    @InjectModel(Service.name)
    private readonly serviceModel: Model<ServiceDocument>,
    @InjectModel(Accessory.name)
    private readonly accessoryModel: Model<AccessoryDocument>,
    @InjectModel(HearingAid.name)
    private readonly hearingAidModel: Model<HearingAidDocument>,
    @InjectModel(Treatment.name)
    private readonly treatmentModel,
    @InjectModel(Group.name)
    private readonly groupModel: Model<GroupDocument>,
  ) {}

  async findAllArticles(
    page: number,
    pageSize: number,
    filters?: any,
  ): Promise<{ data: Article[]; total: number }> {
    let query = this.articleModel.find();

    if (filters) {
      query = query.find(filters);
    }

    const total = await this.articleModel.countDocuments(query).exec();

    const data = await query
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .exec();

    return { data, total };
  }

  async findArticlesByType(
    articleType: string,
    page: number,
    pageSize: number,
    filters?: any,
  ): Promise<{ data: Article[]; total: number }> {
    let query = this.articleModel.find({ type: articleType });

    if (filters) {
      query = query.find(filters);
    }

    const total = await this.articleModel.countDocuments(query).exec();

    const data = await query
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .exec();

    return { data, total };
  }

  async findArticlesByPriceRange(
    page: number,
    pageSize: number,
    minPrice: number,
    maxPrice: number,
  ): Promise<{ data: Article[]; total: number }> {
    const total = await this.articleModel
      .countDocuments({ price: { $gte: minPrice, $lte: maxPrice } })
      .exec();

    const data = await this.articleModel
      .find({ price: { $gte: minPrice, $lte: maxPrice } })
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .exec();

    return { data, total };
  }

  async findLensByGroup(
    lensType: string,
    sphericalRange: { x: number; y: number },
    cylindricalRange: { x: number; y: number },
  ) {
    const groups = await this.groupModel.find({
      lensType: lensType,
      sphericalRange: sphericalRange,
      cylindricalRange: cylindricalRange,
    });

    const lensSet = new Set<string>();

    for (const group of groups) {
      for (const lensId of group.lenses) {
        lensSet.add(lensId.toString());
      }
    }

    return Array.from(lensSet).map((id) => new Types.ObjectId(id));
  }

  async findAllGroups(): Promise<Group[]> {
    return this.groupModel.find().exec();
  }

  async searchArticles(
    page: number,
    pageSize: number,
    query: string,
    filters?: any,
  ): Promise<{ data: Article[]; total: number }> {
    if (page <= 0) page = 1;
    if (pageSize <= 0) pageSize = 10;

    const sanitizedQuery = query.replace(/[^a-zA-Z0-9 ]/g, '');

    const filter = {
      $or: [
        { name: { $regex: sanitizedQuery, $options: 'i' } },
        { model: { $regex: sanitizedQuery, $options: 'i' } },
        { brand: { $regex: sanitizedQuery, $options: 'i' } },
        { style: { $regex: sanitizedQuery, $options: 'i' } },
      ],
      ...filters,
    };

    const total = await this.articleModel.countDocuments(filter).exec();

    const data = await this.articleModel
      .find(filter)
      .skip((page - 1) * pageSize)
      .limit(pageSize)
      .exec();

    return { data, total };
  }

  async createLensesArticle(lensesData: LensesDTO): Promise<LensesDocument> {
    const newLenses = new this.lensesModel({
      ...lensesData,
    });

    return newLenses.save();
  }

  async createFrameArticle(frameData: FrameDTO): Promise<FrameDocument> {
    const newFrame = new this.frameModel({
      ...frameData,
    });

    return await newFrame.save();
  }

  async createContactLenses(
    contactLensesData: ArticleDTO,
  ): Promise<ContactLensesDocument> {
    const newContactLenses = new this.contactLensesModel({
      ...contactLensesData,
    });

    return await newContactLenses.save();
  }

  async createService(serviceData: ArticleDTO): Promise<ServiceDocument> {
    const newService = new this.serviceModel({
      ...serviceData,
    });

    return await newService.save();
  }

  async createAccessory(accessoryData: ArticleDTO): Promise<AccessoryDocument> {
    const newAccessory = new this.accessoryModel({
      ...accessoryData,
    });

    return await newAccessory.save();
  }

  async createHearingAid(
    hearingAidData: ArticleDTO,
  ): Promise<HearingAidDocument> {
    const newHearingAid = new this.hearingAidModel({
      ...hearingAidData,
    });

    return await newHearingAid.save();
  }

  async createTreatment(
    treatmentData: TreatmentDTO,
  ): Promise<TreatmentDocument> {
    const newTreatment = new this.treatmentModel({
      ...treatmentData,
    });

    return await newTreatment.save();
  }

  async createGroup(groupData: GroupDTO): Promise<GroupDocument> {
    const newGroup = new this.groupModel({
      ...groupData,
    });

    return await newGroup.save();
  }

  async addLensToGroup(groupId: string, lensId: string): Promise<GroupDTO> {
    const group = await this.groupModel.findById(groupId).exec();
    if (!group) {
      throw new Error('Group not found');
    }

    if (group.lenses && group.lenses.includes(lensId)) {
      throw new Error('Lens already added to the group');
    }

    group.lenses = group.lenses ? [...group.lenses, lensId] : [lensId];

    await group.save();

    return group;
  }

  async deleteUsingName(name: string): Promise<void> {
    return await this.articleModel.findOneAndDelete({ name });
  }

  async deleteUsingId(id: string): Promise<void> {
    await this.groupModel.updateMany({ lenses: id }, { $pull: { lenses: id } });

    await this.articleModel.findByIdAndDelete(id);
  }

  async bulkDeleteUsingId(
    articleIds: string[],
  ): Promise<{ deletedCount: number; invalidIds: string[] }> {
    if (!articleIds?.length)
      throw new BadRequestException('El array de ids no puede estar vacío');

    const existingIds = (
      await this.articleModel.find({ _id: { $in: articleIds } }, '_id')
    ).map((item) => item._id.toString());
    const invalidIds = articleIds.filter((id) => !existingIds.includes(id));

    const { deletedCount } = existingIds.length
      ? await this.articleModel.deleteMany({ _id: { $in: existingIds } })
      : { deletedCount: 0 };

    return { deletedCount, invalidIds };
  }

  async updateUsingId(
    id: string,
    updateArticleDTO: UpdateArticleDTO,
  ): Promise<Article> {
    const article = await this.articleModel.findById(id);

    if (!article) throw new NotFoundException('Article not found');

    const updatedData = Object.fromEntries(
      Object.entries(updateArticleDTO).filter(
        ([_, value]) => value !== undefined,
      ),
    );

    Object.assign(article, updatedData);

    return await article.save();
  }

  async bulkPriceChange(query: string, newPrice: number) {
    const sanitizedQuery = query.replace(/[^a-zA-Z0-9 ]/g, '');

    const filter = {
      $or: [
        { model: { $regex: sanitizedQuery, $options: 'i' } },
        { brand: { $regex: sanitizedQuery, $options: 'i' } },
        { style: { $regex: sanitizedQuery, $options: 'i' } },
        { name: { $regex: sanitizedQuery, $options: 'i' } },
      ],
    };

    try {
      const updateResult = await this.articleModel.updateMany(filter, {
        $set: { price: newPrice },
      });

      return updateResult;
    } catch (error) {
      throw new Error('Failed to update prices.');
    }
  }

  async updateUsingName(
    name: string,
    UpdateArticleDTO: Partial<UpdateArticleDTO>,
  ): Promise<Article> {
    const article = await this.articleModel.findOne({ name });

    if (!article) throw new NotFoundException('Article not found');

    const updatedData = Object.fromEntries(
      Object.entries(UpdateArticleDTO).filter(
        ([_, value]) => value !== undefined,
      ),
    );

    Object.assign(article, updatedData);

    return await article.save();
  }
}
