import { PartialType } from '@nestjs/mapped-types';
import { CreateLeadeDto } from './create-leade.dto';

export class UpdateLeadedto extends PartialType(CreateLeadeDto) {}
