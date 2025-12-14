import { Injectable } from '@nestjs/common';
import * as l from '@flyskypie/biomes-aql-utils';

import { allAssets } from '@flyskypie/biomes-galois-core/assets';

import { AssetGeneratorService } from './asset-generator.service';

@Injectable()
export class AssetService {
  constructor(private assetGeneratorService: AssetGeneratorService) {}

  async getHello(): Promise<any> {
    // const path = this.configService.get<string>('GALOIS_ASSET_PATH');
    const assets = allAssets();
    const [, item] = assets[0];
    return await this.assetGeneratorService.build(item);
  }

  async buildAsset(node: l.GeneralNode<string>): Promise<any> {
    return await this.assetGeneratorService.build(node);
  }

  getAssets(): [string, l.GeneralNode<string>][] {
    return allAssets();
  }
}
