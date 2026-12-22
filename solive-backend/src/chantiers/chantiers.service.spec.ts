import { ChantiersService } from './chantiers.service';
import { PrismaService } from '../prisma/prisma.service';

describe('ChantiersService.computeGlobalProgress', () => {
  const service = new ChantiersService({} as PrismaService);

  it('returns 0 when there are no lots', () => {
    expect(service.computeGlobalProgress([])).toBe(0);
  });

  it('averages lot progress (seed chantier: 100, 50, 0 -> 50)', () => {
    expect(service.computeGlobalProgress([{ progress: 100 }, { progress: 50 }, { progress: 0 }])).toBe(50);
  });
});
