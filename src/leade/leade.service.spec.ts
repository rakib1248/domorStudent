import { Test, TestingModule } from '@nestjs/testing';
import { LeadeService } from './leade.service';

describe('LeadeService', () => {
  let service: LeadeService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LeadeService],
    }).compile();

    service = module.get<LeadeService>(LeadeService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
