import { Body, Controller, Get, Post } from '@nestjs/common';
import * as l from '@flyskypie/biomes-aql-utils';

import { AssetService } from './asset.service';

@Controller('assets')
export class AssetController {
  constructor(private readonly appService: AssetService) {}

  @Get()
  getAssets(): [string, l.GeneralNode<string>][] {
    return this.appService.getAssets();
  }

  @Post('build')
  async buildAsset(@Body() asset: l.GeneralNode<string>): Promise<any> {
    return this.appService.buildAsset(asset);
  }
}
