import { Controller } from '@nestjs/common';
import { ChantiersService } from './chantiers.service';

@Controller('chantiers')
export class ChantiersController {
  constructor(private readonly service: ChantiersService) {}
}
