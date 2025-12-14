import { join } from 'node:path';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { glob } from 'glob';

@Injectable()
export class EditorService {
  constructor(private configService: ConfigService) {}

  public async glob(pattern: RegExp): Promise<string[]> {
    const assetPath = this.configService.get<string>('GALOIS_ASSET_PATH');
    if (!assetPath) {
      throw new Error();
    }
    return new Promise((resolve) => {
      glob(join(assetPath, '**'), (err, files: string[]) => {
        resolve(files.filter((path) => pattern.test(path)));
      });
    });
  }
}
