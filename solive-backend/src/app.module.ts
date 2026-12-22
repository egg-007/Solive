import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ChantiersModule } from './chantiers/chantiers.module';
import { LotsModule } from './lots/lots.module';
import { RapportsModule } from './rapports/rapports.module';
import { IncidentsModule } from './incidents/incidents.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UsersModule,
    ChantiersModule,
    LotsModule,
    RapportsModule,
    IncidentsModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
