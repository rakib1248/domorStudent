import { UpdateLeadedto } from './dto/update-leade.dto';
import { CreateLeadeDto, VerifyMailDto } from './dto/create-leade.dto';
import { LeadeService } from './leade.service';
import { storage } from 'src/common/uploadeImage';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UploadedFile,
  UseInterceptors,
  ValidationPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('leade')
export class LeadeController {
  constructor(private readonly leadeService: LeadeService) {}

  @Post('verify')
  verifyMail(@Body() dto: VerifyMailDto) {
    return this.leadeService.verufyMail(dto.email, dto.fullName, dto.code);
  }

  @Post()
  @UseInterceptors(FileInterceptor('file', { storage }))
  create(
    @Body(ValidationPipe) createLeadeDto: CreateLeadeDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.leadeService.create(createLeadeDto, file);
  }

  @Get()
  findAll() {
    return this.leadeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.leadeService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body(ValidationPipe) updateLeadedto: UpdateLeadedto,
  ) {
    return this.leadeService.update(id, updateLeadedto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.leadeService.remove(id);
  }
}
