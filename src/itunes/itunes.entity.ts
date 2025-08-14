import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class ItunesPodcast {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  kind: string;

  @Column({ type: 'bigint', nullable: true })
  artistId: number | null;

  @Column({ type: 'bigint', nullable: true })
  collectionId: number | null;

  @Column()
  artistName: string;

  @Column()
  collectionName: string;

  @Column({ nullable: true })
  artworkUrl600: string;

  @Column({ nullable: true })
  releaseDate: string;

  @Column({ type: 'bigint', nullable: true })
  trackTimeMillis: number | null;
}
