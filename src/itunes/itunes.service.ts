import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import axios from 'axios';
import { ItunesPodcast } from './itunes.entity';
import { ItunesEpisode } from './itunes-episode.entity';

interface ItunesApiItem {
  wrapperType?: string;
  kind?: string;
  artistId?: number;
  collectionId?: number;
  trackId?: number;
  artistName?: string;
  collectionName?: string;
  trackName?: string;
  collectionCensoredName?: string;
  trackCensoredName?: string;
  artistViewUrl?: string;
  collectionViewUrl?: string;
  feedUrl?: string;
  trackViewUrl?: string;
  artworkUrl30?: string;
  artworkUrl60?: string;
  artworkUrl100?: string;
  collectionPrice?: number;
  trackPrice?: number;
  collectionHdPrice?: number;
  releaseDate?: string;
  collectionExplicitness?: string;
  trackExplicitness?: string;
  trackCount?: number;
  trackTimeMillis?: number;
  country?: string;
  currency?: string;
  primaryGenreName?: string;
  contentAdvisoryRating?: string;
  artworkUrl600?: string;
  genreIds?: string[];
  genres?: string[];
  previewUrl?: string;
  episodeUrl?: string;
  episodeContentType?: string;
  episodeFileExtension?: string;
  episodeGuid?: number;
  closedCaptioning?: string;
  shortDescription?: string;
  longDescription?: string;
}

interface ItunesApiResponse {
  results: ItunesApiItem[];
}

interface SearchResponse {
  podcasts: ItunesPodcast[];
  episodes: ItunesEpisode[];
}

@Injectable()
export class ItunesService {
  constructor(
    @InjectRepository(ItunesPodcast)
    private readonly podcastRepo: Repository<ItunesPodcast>,
    @InjectRepository(ItunesEpisode)
    private readonly episodeRepo: Repository<ItunesEpisode>,
  ) {}

  async search(term: string, limit: number = 18): Promise<SearchResponse> {
    if (!term) {
      throw new HttpException(
        'Query parameter "term" is required',
        HttpStatus.BAD_REQUEST,
      );
    }

    // Helper function for safe number conversion
    const safeNumber = (value: any): number | null => {
      if (value === null || value === undefined || value === '') return null;
      const num = Number(value);
      return isNaN(num) ? null : num;
    };

    // 1. Call iTunes API for podcasts
    const podcastUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=podcast&limit=${limit}`;
    const { data: podcastData } =
      await axios.get<ItunesApiResponse>(podcastUrl);

    // 2. Call iTunes API for episodes
    const episodeUrl = `https://itunes.apple.com/search?term=${encodeURIComponent(term)}&entity=podcastEpisode&limit=${limit}`;
    const { data: episodeData } =
      await axios.get<ItunesApiResponse>(episodeUrl);

    // 3. Extract and save podcast results
    const podcasts = podcastData.results.map((item: ItunesApiItem) => {
      const result = new ItunesPodcast();
      result.kind = item.kind || '';
      result.artistId = safeNumber(item.artistId);
      result.collectionId = safeNumber(item.collectionId);
      result.artistName = item.artistName || '';
      result.collectionName = item.collectionName || '';
      result.artworkUrl600 = item.artworkUrl600 || '';
      result.releaseDate = item.releaseDate || '';
      result.trackTimeMillis = safeNumber(item.trackTimeMillis);
      return result;
    });

    // 4. Extract and save episode results
    const episodes = episodeData.results.map((item: ItunesApiItem) => {
      const result = new ItunesEpisode();
      result.kind = item.kind || '';
      result.collectionId = safeNumber(item.collectionId);
      result.artistName = item.artistName || '';
      result.collectionName = item.collectionName || '';
      result.trackName = item.trackName || '';
      result.artworkUrl600 = item.artworkUrl600 || '';
      result.releaseDate = item.releaseDate || '';
      result.trackTimeMillis = safeNumber(item.trackTimeMillis);
      result.shortDescription = item.shortDescription || '';
      return result;
    });

    // 5. Save both to database
    await this.podcastRepo.save(podcasts);
    await this.episodeRepo.save(episodes);

    // 6. Return both lists
    return {
      podcasts,
      episodes,
    };
  }
}
