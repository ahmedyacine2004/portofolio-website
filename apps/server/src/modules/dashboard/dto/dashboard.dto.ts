import {
  IsIn,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
  Length,
  Min,
  ValidateIf,
} from 'class-validator';

export class DashboardActivityQueryDto {
  category?:
    'all' | 'project' | 'code' | 'system' | 'milestone' | 'certification';
  limit?: number;
}

export class TrackPortfolioEventDto {
  @IsIn(['page_view', 'web_vital'])
  eventType!: 'page_view' | 'web_vital';

  @IsString()
  @Length(1, 512)
  page!: string;

  @IsUUID('4')
  sessionId!: string;

  @IsOptional()
  @IsString()
  @Length(0, 2048)
  referrer?: string;

  @ValidateIf(
    (event: TrackPortfolioEventDto) => event.eventType === 'web_vital',
  )
  @IsIn(['TTFB', 'FCP', 'LCP', 'FID', 'CLS', 'INP'])
  metricName?: 'TTFB' | 'FCP' | 'LCP' | 'FID' | 'CLS' | 'INP';

  @ValidateIf(
    (event: TrackPortfolioEventDto) => event.eventType === 'web_vital',
  )
  @IsNumber()
  @Min(0)
  metricValue?: number;

  @ValidateIf(
    (event: TrackPortfolioEventDto) => event.eventType === 'web_vital',
  )
  @IsIn(['good', 'needs-improvement', 'poor'])
  metricRating?: 'good' | 'needs-improvement' | 'poor';

  @ValidateIf(
    (event: TrackPortfolioEventDto) => event.eventType === 'web_vital',
  )
  @IsString()
  @Length(1, 64)
  navigationType?: string;
}
