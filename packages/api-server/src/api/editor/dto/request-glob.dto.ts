import { ApiProperty } from '@nestjs/swagger';

export class RequestGlobDto {
  @ApiProperty({
    example: 'blocks\\/textures\\/[^/]*\\.png',
  })
  regExp: string;
}
