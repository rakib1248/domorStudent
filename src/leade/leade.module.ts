import { Module } from '@nestjs/common';
import { LeadeController } from './leade.controller';
import { LeadeService } from './leade.service';
import { MailService } from 'src/mail/mail.service';

@Module({
  controllers: [LeadeController],
  providers: [LeadeService, MailService],
})
export class LeadeModule {}
