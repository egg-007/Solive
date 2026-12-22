import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

/** Day 3: user lookup, password hashing, list by role. */
@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}
}
