import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { AssetController } from './asset.controller';
import { AssetService } from './asset.service';
import { AssetGeneratorService } from './asset-generator.service';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [AssetController],
  providers: [AssetService, AssetGeneratorService],
})
export class AssetModule {}
