import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { Type } from 'class-transformer';
import {
  IsArray,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';

import { AIAssistantService } from './ai-assistant.service';

class AssistantAttachmentDto {
  @IsOptional()
  @IsString()
  @IsIn(['image', 'text', 'document'])
  type?: 'image' | 'text' | 'document';

  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  url?: string;

  @IsOptional()
  @IsString()
  mimeType?: string;

  @IsOptional()
  @IsString()
  @MaxLength(14 * 1024 * 1024)
  data?: string;
}

class AskAssistantDto {
  @IsString()
  @IsNotEmpty()
  message: string;

  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AssistantAttachmentDto)
  attachments?: AssistantAttachmentDto[];
}

@Controller('api/ai')
export class AIAssistantController {
  constructor(private readonly aiAssistantService: AIAssistantService) {}

  @Post('ask')
  @HttpCode(HttpStatus.OK)
  async ask(@Body() body: AskAssistantDto) {
    const message = body?.message?.trim();

    if (!message) {
      return {
        success: false,
        message: 'Please provide a question or prompt.',
        data: null,
      };
    }

    return {
      success: true,
      message: 'Assistant answer generated successfully',
      data: {
        reply: await this.aiAssistantService.generateAnswer(
          message,
          body.attachments ?? [],
        ),
        timestamp: new Date().toISOString(),
      },
    };
  }
}
