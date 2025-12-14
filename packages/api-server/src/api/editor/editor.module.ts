import { Module } from '@nestjs/common';

import { EditorController } from './editor.controller';
import { EditorService } from './editor.service';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [EditorController],
  providers: [EditorService],
})
export class EditorModule {}
