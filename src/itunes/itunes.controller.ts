import { Controller, Get, Query } from '@nestjs/common';
import { ItunesService } from './itunes.service';
import { ItunesPodcast } from './itunes.entity';
import { ItunesEpisode } from './itunes-episode.entity';

interface SearchResponse {
  podcasts: ItunesPodcast[];
  episodes: ItunesEpisode[];
}

@Controller('itunes')
export class ItunesController {
  constructor(private readonly itunesService: ItunesService) {}

  @Get('search')
  async search(
    @Query('term') term: string,
    @Query('limit') limit?: string,
  ): Promise<SearchResponse> {
    const limitNumber = limit ? parseInt(limit, 10) : 25;
    return this.itunesService.search(term, limitNumber);
  }
}
