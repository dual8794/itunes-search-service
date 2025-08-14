import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItunesModule } from './itunes/itunes.module';
import { ItunesEpisode } from './itunes/itunes-episode.entity';
import { ItunesPodcast } from './itunes/itunes.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DATABASE_HOST,
      port: parseInt(process.env.DATABASE_PORT || '5432'),
      username: process.env.DATABASE_USER,
      password: process.env.DATABASE_PASSWORD,
      database: process.env.DATABASE_NAME,
      entities: [ItunesEpisode, ItunesPodcast],
      synchronize: true, // For dev only
    }),
    ItunesModule,
  ],
})
export class AppModule {}
