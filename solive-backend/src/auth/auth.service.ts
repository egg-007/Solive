import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

/** Day 3: login + /auth/me with JWT. */
@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}
}
