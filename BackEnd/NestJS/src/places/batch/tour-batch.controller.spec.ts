import { Test, type TestingModule } from '@nestjs/testing';
import { jest } from '@jest/globals';
import { TourBatchController } from './tour-batch.controller';
import { TourBatchRunner, type TourBatchResult } from './tour-batch.runner';
import { AuthService } from '../../auth/auth.service';

describe('TourBatchController', () => {
  let controller: TourBatchController;
  const mockRunner = {
    run: jest.fn<() => Promise<TourBatchResult>>(),
    runManual: jest.fn<(options?: any) => Promise<TourBatchResult>>(),
  };

  beforeEach(async () => {
    mockRunner.run.mockReset();
    mockRunner.runManual.mockReset();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [TourBatchController],
      providers: [
        // 권한 검사는 auth.integration.test.cjs에서 HTTP로 확인한다. 여기서는 가드 의존성만 채운다.
        { provide: AuthService, useValue: { getUserFromToken: async () => null } },
        {
          provide: TourBatchRunner,
          useValue: mockRunner,
        },
      ],
    }).compile();

    controller = module.get<TourBatchController>(TourBatchController);
  });

  it('triggers batch run on POST /places/batch/run without body', async () => {
    mockRunner.run.mockResolvedValue({ status: 'completed' });
    const result = await controller.runBatch();
    expect(mockRunner.run).toHaveBeenCalledTimes(1);
    expect(result).toEqual({ status: 'completed' });
  });

  it('triggers manual run on POST /places/batch/initial', async () => {
    mockRunner.runManual.mockResolvedValue({ status: 'completed' });
    const result = await controller.runInitialPost({ pageSize: 50, maxPages: 5 });
    expect(mockRunner.runManual).toHaveBeenCalledWith({ mode: 'initial', pageSize: 50, maxPages: 5 });
    expect(result).toEqual({ status: 'completed' });
  });

  it('triggers manual run on POST /places/batch/run with mode initial', async () => {
    mockRunner.runManual.mockResolvedValue({ status: 'completed' });
    const result = await controller.runBatch({ mode: 'initial', maxPages: 10 });
    expect(mockRunner.runManual).toHaveBeenCalledWith({ mode: 'initial', maxPages: 10 });
    expect(result).toEqual({ status: 'completed' });
  });
});
