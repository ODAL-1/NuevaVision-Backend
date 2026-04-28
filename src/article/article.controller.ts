import {
  BadRequestException,
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  Patch,
  Post,
  Put,
  Query,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { ArticleService } from './article.service';
import { LensesDTO } from 'src/common/dtos/lenses.dto';
import { ArticleDTO } from 'src/common/dtos/article.dto';
import { Article } from 'src/common/mongo/schemas/article.schema';
import { UpdateArticleDTO } from 'src/common/dtos/update-article.dto';
import { PriceRangeDto } from 'src/common/dtos/price-range.dto';
import { AuthGuard } from 'src/auth/guards/auth.guard';
import { FrameDTO } from 'src/common/dtos/frame.dto';
import { ArticleType } from 'src/common/enums/article-type.enum';
import { TreatmentDTO } from 'src/common/dtos/treatment.dto';
import { GroupDTO } from 'src/common/dtos/group.dto';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiQuery,
  ApiParam,
  ApiBody,
  getSchemaPath,
} from '@nestjs/swagger';
import { BulkPriceChangeDTO } from 'src/common/dtos/bulk-price-change.dto';

@ApiTags('Articles')
@ApiBearerAuth()
@Controller('article')
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Post('all')
  @UseGuards(AuthGuard)
  @ApiOperation({
    summary: 'Obtener todos los artículos con paginado y filtros',
  })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'pageSize', required: false, type: Number })
  @ApiBody({ required: false, schema: { type: 'object' } })
  @ApiResponse({ status: 200, description: 'List of articles' })
  async findAllArticles(
    @Query('page') page: number = 1,
    @Query('pageSize') pageSize: number = 10,
    @Body() filters?: any,
  ): Promise<{ data: Article[]; total: number }> {
    return this.articleService.findAllArticles(page, pageSize, filters);
  }

  @Post('type/:type')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Obtener artículos por tipo' })
  @ApiParam({ name: 'type', enum: ArticleType })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'pageSize', required: false, type: Number })
  @ApiBody({ required: false, schema: { type: 'object' } })
  async findArticlesByType(
    @Param('type') type: string,
    @Query('page') page: number = 1,
    @Query('pageSize') pageSize: number = 10,
    @Body() filters?: any,
  ): Promise<{ data: Article[]; total: number }> {
    return await this.articleService.findArticlesByType(
      type,
      page,
      pageSize,
      filters,
    );
  }

  @Get('price-range')
  @UseGuards(AuthGuard)
  @UsePipes(new ValidationPipe({ transform: true }))
  @ApiOperation({ summary: 'Obtener artículos dentro de un rango de precios' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'pageSize', required: false, type: Number })
  @ApiQuery({ name: 'minPrice', type: String })
  @ApiQuery({ name: 'maxPrice', type: String })
  async findArticlesByPriceRange(
    @Query('page') page: number = 1,
    @Query('pageSize') pageSize: number = 10,
    @Query() priceRangeDto: PriceRangeDto,
  ): Promise<{ data: Article[]; total: number }> {
    const min = parseFloat(priceRangeDto.minPrice);
    const max = parseFloat(priceRangeDto.maxPrice);

    if (min > max) {
      throw new BadRequestException(
        'El mínimo no puede ser más grande que el máximo',
      );
    }

    return this.articleService.findArticlesByPriceRange(
      page,
      pageSize,
      min,
      max,
    );
  }

  @Get('lenses/group/all')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Obtener todos los grupos de cristales' })
  async findAllGroups() {
    return this.articleService.findAllGroups();
  }

  @Post('search')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Buscar los artículos con una query y filtros' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'pageSize', required: false, type: Number })
  @ApiQuery({ name: 'query', type: String })
  @ApiBody({ schema: { type: 'object' } })
  async searchArticles(
    @Query('page') page: number = 1,
    @Query('pageSize') pageSize: number = 10,
    @Query('query') query: string,
    @Body() filters: any,
  ) {
    return await this.articleService.searchArticles(
      page,
      pageSize,
      query,
      filters,
    );
  }

  @Post(':type/new')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Crear un nuevo articulo según el tipo' })
  @ApiParam({ name: 'type', enum: ArticleType })
  @ApiBody({
    schema: {
      oneOf: [
        { $ref: getSchemaPath(LensesDTO) },
        { $ref: getSchemaPath(ArticleDTO) },
        { $ref: getSchemaPath(FrameDTO) },
        { $ref: getSchemaPath(TreatmentDTO) },
      ],
    },
  })
  async createArticle(
    @Param('type') type: string,
    @Body() articleData: LensesDTO | ArticleDTO | FrameDTO | TreatmentDTO,
  ) {
    const articleCreationMap = {
      [ArticleType.Lenses]: () =>
        this.articleService.createLensesArticle(articleData as LensesDTO),
      [ArticleType.Frame]: () =>
        this.articleService.createFrameArticle(articleData as FrameDTO),
      [ArticleType.ContactLenses]: () =>
        this.articleService.createContactLenses(articleData),
      [ArticleType.Service]: () =>
        this.articleService.createService(articleData),
      [ArticleType.Accessory]: () =>
        this.articleService.createAccessory(articleData),
      [ArticleType.HearingAid]: () =>
        this.articleService.createHearingAid(articleData),
      [ArticleType.Treatment]: () =>
        this.articleService.createTreatment(articleData as TreatmentDTO),
    };

    const createArticle = articleCreationMap[type];

    if (createArticle) {
      return await createArticle();
    } else {
      throw new Error(`Tipo de artículo desconocido: ${type}`);
    }
  }

  @Post('lenses/group/new')
  @ApiOperation({ summary: 'Crear un nuevo grupo de cristales' })
  @ApiBody({ type: GroupDTO })
  async createLensesGroup(@Body() groupData: GroupDTO) {
    return this.articleService.createGroup(groupData);
  }

  @Delete('name/:name')
  @UseGuards(AuthGuard)
  @HttpCode(200)
  @ApiOperation({ summary: 'Borrar un articulo por el nombre' })
  @ApiParam({ name: 'name', type: String })
  async deleteUsingName(@Param('name') name: string) {
    return await this.articleService.deleteUsingName(name);
  }

  @Delete('id/:id')
  @UseGuards(AuthGuard)
  @HttpCode(200)
  @ApiOperation({ summary: 'Borrar un articulo utilizando ID' })
  @ApiParam({ name: 'id', type: String })
  async deleteUsingId(@Param('id') id: string) {
    return await this.articleService.deleteUsingId(id);
  }

  @Post('selected')
  @UseGuards(AuthGuard)
  @HttpCode(200)
  @ApiOperation({ summary: 'Borrado masivo usando IDs' })
  @ApiBody({ type: [String] })
  async bulkDeleteUsingId(@Body() articleIds: string[]) {
    if (!Array.isArray(articleIds)) {
      throw new BadRequestException('articleIds tiene que ser un array');
    }

    return this.articleService.bulkDeleteUsingId(articleIds);
  }

  @Post('group/:groupId/:lensId')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Agrega un cristal a un grupo' })
  @ApiParam({ name: 'groupId', type: String })
  @ApiParam({ name: 'lensId', type: String })
  async addLensToGroup(
    @Param('groupId') groupId: string,
    @Param('lensId') lensId: string,
  ) {
    try {
      const updatedGroup = await this.articleService.addLensToGroup(
        groupId,
        lensId,
      );
      return updatedGroup;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }

  @Put('name/:name')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Actualizar un articulo por el nombre' })
  @ApiParam({ name: 'name', type: String })
  @ApiBody({ type: UpdateArticleDTO })
  async updateUsingName(
    @Param('name') name: string,
    @Body() UpdateArticleDTO: Partial<UpdateArticleDTO>,
  ) {
    return await this.articleService.updateUsingName(name, UpdateArticleDTO);
  }

  @Put('id/:id')
  @UseGuards(AuthGuard)
  @ApiOperation({ summary: 'Actualizar un articulo por ID' })
  @ApiParam({ name: 'id', type: String })
  @ApiBody({ type: UpdateArticleDTO })
  async updateUsingId(
    @Param('id') id: string,
    @Body() UpdateArticleDTO: Partial<UpdateArticleDTO>,
  ) {
    return await this.articleService.updateUsingId(id, UpdateArticleDTO);
  }

  @Get('group/lens')
  @UseGuards(AuthGuard)
  @ApiOperation({
    summary:
      'Obtener todos los cristales de un grupo que coincida con los datos',
  })
  async findLensByGroup(
    @Body() lensType: string,
    sphericalRange: { x: number; y: number },
    cylindricalRange: { x: number; y: number },
  ) {
    return await this.articleService.findLensByGroup(
      lensType,
      sphericalRange,
      cylindricalRange,
    );
  }

  @Patch('bulk-price-change')
  @ApiOperation({
    summary:
      'Cambio masivo del precio de los artículos en función del filtro y de las ID de articulo',
  })
  @ApiBody({
    type: BulkPriceChangeDTO,
    description: 'Cuerpo de la solicitud de cambio de precio',
  })
  @ApiResponse({
    status: 200,
    description: 'Precio actualizado exitosamente',
  })
  @ApiResponse({
    status: 400,
    description: 'Petición incorrecta',
  })
  async bulkPriceChange(@Body() bulkPriceChangeDto: BulkPriceChangeDTO) {
    const { query, newPrice } = bulkPriceChangeDto;
    return this.articleService.bulkPriceChange(query, newPrice);
  }
}
