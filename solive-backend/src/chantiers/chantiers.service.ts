import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

/** Day 5: CRUD, pagination, filters. Day 6: global progress. */
@Injectable()
export class ChantiersService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Decision D2 (Day 1): global progress is the simple average of lot
   * progress, and 0 when the chantier has no lots yet.
   */
  computeGlobalProgress(lots: ReadonlyArray<{ progress: number }>): number {
    if (lots.length === 0) return 0;
    const total = lots.reduce((sum, lot) => sum + lot.progress, 0);
    return Math.round(total / lots.length);
  }
}
