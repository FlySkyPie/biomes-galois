import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { EditorModule } from './api/editor/editor.module';
import { AssetModule } from './api/asset/asset.module';

@Module({
  imports: [ConfigModule.forRoot(), EditorModule, AssetModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
