import { Body, Controller, Post } from '@nestjs/common';

import { RequestGlobDto } from './dto/request-glob.dto';
import { EditorService } from './editor.service';

@Controller({ path: 'editor', version: '1' })
export class EditorController {
  constructor(private readonly editorService: EditorService) {}

  @Post('glob')
  async requestGlob(@Body() requestGlobDto: RequestGlobDto): Promise<any> {
    return this.editorService.glob(new RegExp(requestGlobDto.regExp));
  }
}
