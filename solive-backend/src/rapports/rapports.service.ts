import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

/** Day 8: daily reports with assignment + status rules. */
@Injectable()
export class RapportsService {
  constructor(private readonly prisma: PrismaService) {}
}
