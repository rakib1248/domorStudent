import { Test, TestingModule } from '@nestjs/testing';
import { LeadeController } from './leade.controller';

describe('LeadeController', () => {
  let controller: LeadeController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LeadeController],
    }).compile();

    controller = module.get<LeadeController>(LeadeController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
