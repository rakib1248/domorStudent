import { MailService } from './../mail/mail.service';
import { UpdateLeadedto } from './dto/update-leade.dto';
import { CreateLeadeDto } from './dto/create-leade.dto';
import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { generateSlug } from 'src/common/utils';
import { deleteCloudImage } from 'src/common/uploadeImage';

@Injectable()
export class LeadeService {
  constructor(
    private prisma: PrismaService,
    private mailService: MailService,
  ) {}

  async verufyMail(to: string, name: string, code: string) {
    await this.mailService.sendMail(to, 'Ragistation Verify', name, code);
  }

  async create(createLeadeDto: CreateLeadeDto, file: Express.Multer.File) {
    return await this.prisma.leade.create({
      data: {
        fullName: createLeadeDto.fullName,
        slug: generateSlug(createLeadeDto.fullName),
        dec: createLeadeDto.dec,
        email: createLeadeDto.email,
        image: file ? file.path : null,
        imageId: file ? file.filename : null,
      },
    });
  }

  async findAll() {
    return await this.prisma.leade.findMany();
  }

  async findOne(id: string) {
    return await this.prisma.leade.findUnique({
      where: { id },
    });
  }

  async update(id: string, updateLeadedto: UpdateLeadedto) {
    return await this.prisma.leade.update({
      where: { id },
      data: updateLeadedto,
    });
  }

  async remove(id: string) {
    const leade = await this.prisma.leade.findUnique({
      where: { id },
    });
    if (!leade) {
      throw new Error('Brand not found');
    }
    if (leade.imageId) {
      await deleteCloudImage(leade.imageId);
    }

    return await this.prisma.leade.delete({
      where: { id },
    });
  }
}
