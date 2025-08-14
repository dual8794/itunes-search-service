import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItunesController } from './itunes.controller';
import { ItunesService } from './itunes.service';
import { ItunesPodcast } from './itunes.entity';
import { ItunesEpisode } from './itunes-episode.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ItunesPodcast, ItunesEpisode])],
  controllers: [ItunesController],
  providers: [ItunesService],
})
export class ItunesModule {}
