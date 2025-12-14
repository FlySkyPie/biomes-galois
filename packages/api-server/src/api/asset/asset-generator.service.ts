import { ChildProcess, spawn } from 'node:child_process';
import { join, dirname } from 'node:path';
import * as readline from 'node:readline';
import type { Readable, Writable } from 'node:stream';

import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as l from '@flyskypie/biomes-aql-utils';
import type {
  AssetData,
  ErrorData,
} from '@flyskypie/biomes-galois-core/interface/types/data';

import { parseBuildResult, serializeQuery } from '../../utilities';

@Injectable()
export class AssetGeneratorService {
  private process: ChildProcess | undefined;
  private queue: Promise<unknown> = Promise.resolve();

  constructor(private configService: ConfigService) {
    const buildCommand = join(
      dirname(require.resolve('@flyskypie/biomes-aql-utils')),
      'build',
    );

    const assetPath = this.configService.get<string>('GALOIS_ASSET_PATH');

    this.process = spawn(
      buildCommand,
      ['batch', `--workspace="${assetPath}"`, '--ignore_sigint'],
      {
        // cwd: execDir,
        stdio: ['ignore', 'inherit', 'inherit', 'pipe', 'pipe'],
        shell: true,
        windowsHide: true,
      },
    );
  }

  private send(data: string) {
    try {
      (this.process?.stdio[3] as Writable)?.write(data);
    } catch (error) {
      console.error(error);
    }
  }

  async stop() {
    this.queue = this.queue.then(() => {
      this.send('\n\n'); // End process.
      this.process = undefined;
    });
    return this.queue as Promise<void>;
  }

  async build<T extends AssetData>(asset: l.Asset): Promise<T | ErrorData> {
    if (!this.process) {
      throw new Error('Asset server not running');
    }
    const program = serializeQuery(asset);
    this.queue = this.queue.then(() => {
      this.send(`${program.length}\n${program}`);
      return new Promise((resolve, reject) => {
        if (!this.process) {
          reject(new Error('Asset server not running'));
          return;
        }
        const rl = readline.createInterface({
          input: this.process.stdio[4] as Readable,
          crlfDelay: Infinity,
        });
        rl.once('line', (data) => {
          const result = Buffer.from(data.slice(2, data.length - 1), 'base64');
          resolve(parseBuildResult(result));
          rl.close();
        });
      });
    });
    return this.queue as Promise<T>;
  }
}
