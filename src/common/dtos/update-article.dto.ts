import { ArticleDTO } from './article.dto';
import { FrameDTO } from './frame.dto';
import { LensesDTO } from './lenses.dto';

export class UpdateArticleDTO
  implements Partial<ArticleDTO & FrameDTO & LensesDTO> {}
