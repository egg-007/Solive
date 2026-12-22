import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

/** Day 6: lots per chantier, progress updates. */
@Injectable()
export class LotsService {
  constructor(private readonly prisma: PrismaService) {}
}
