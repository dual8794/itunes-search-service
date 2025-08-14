// iTunes Search API Response Types for Frontend

export interface ItunesPodcast {
  id: number;
  wrapperType: string;
  kind: string;
  artistId: number | null;
  collectionId: number | null;
  trackId: number | null;
  artistName: string;
  collectionName: string;
  trackName: string;
  collectionCensoredName: string;
  trackCensoredName: string;
  artistViewUrl: string;
  collectionViewUrl: string;
  feedUrl: string;
  trackViewUrl: string;
  artworkUrl30: string;
  artworkUrl60: string;
  artworkUrl100: string;
  artworkUrl600: string;
  collectionPrice: number | null;
  trackPrice: number | null;
  collectionHdPrice: number | null;
  releaseDate: string;
  collectionExplicitness: string;
  trackExplicitness: string;
  trackCount: number | null;
  trackTimeMillis: number | null;
  country: string;
  currency: string;
  primaryGenreName: string;
  contentAdvisoryRating: string;
  genreIds: string;
  genres: string;
  previewUrl: string;
}

export interface ItunesEpisode {
  id: number;
  wrapperType: string;
  kind: string;
  collectionId: number | null;
  trackId: number | null;
  artistName: string;
  collectionName: string;
  trackName: string;
  collectionCensoredName: string;
  trackCensoredName: string;
  collectionViewUrl: string;
  feedUrl: string;
  trackViewUrl: string;
  artworkUrl30: string;
  artworkUrl60: string;
  artworkUrl100: string;
  artworkUrl600: string;
  collectionPrice: number | null;
  trackPrice: number | null;
  collectionHdPrice: number | null;
  releaseDate: string;
  collectionExplicitness: string;
  trackExplicitness: string;
  trackCount: number | null;
  trackTimeMillis: number | null;
  country: string;
  currency: string;
  primaryGenreName: string;
  contentAdvisoryRating: string;
  genreIds: string;
  genres: string;
  previewUrl: string;
  episodeUrl: string;
  episodeContentType: string;
  episodeFileExtension: string;
  episodeGuid: number | null;
  closedCaptioning: string;
  shortDescription: string;
  longDescription: string;
}

export interface ItunesSearchResponse {
  podcasts: ItunesPodcast[];
  episodes: ItunesEpisode[];
}

// Frontend-specific types for better UX
export interface PodcastCard {
  id: number;
  title: string;
  artist: string;
  artwork: string;
  genre: string;
  episodeCount: number | null;
  feedUrl: string;
  viewUrl: string;
  releaseDate: string;
  description?: string;
}

export interface EpisodeCard {
  id: number;
  title: string;
  podcastName: string;
  artist: string;
  artwork: string;
  duration: string;
  releaseDate: string;
  description: string;
  audioUrl: string;
  viewUrl: string;
  fileType: string;
}

// Utility types for API calls
export interface SearchParams {
  term: string;
  limit?: number;
}

export interface ApiError {
  message: string;
  status: number;
  timestamp: string;
}
