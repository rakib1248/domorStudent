import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { verificationEmailTemplate } from 'src/common/utils';

@Injectable()
export class MailService {
  constructor(private milerService: MailerService) {}

  async sendMail(to: string, sub: string, name: string, code: string) {
    await this.milerService.sendMail({
      to: to,
      subject: sub,
      html: verificationEmailTemplate(name, code),
    });
  }
}
