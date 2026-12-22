import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

/** Day 9: declare + close non-conformities. */
@Injectable()
export class IncidentsService {
  constructor(private readonly prisma: PrismaService) {}
}
