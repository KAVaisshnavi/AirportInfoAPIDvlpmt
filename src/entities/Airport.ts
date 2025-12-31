import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Index } from 'typeorm';
import { City } from './City';

@Entity('airports')
export class Airport {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 10, nullable: true, name: 'icao_code' })
    icao_code!: string | null;

    @Index({ unique: true })
    @Column({ type: 'varchar', length: 3, name: 'iata_code' })
    iata_code!: string;

    @Column({ type: 'varchar', length: 500 })
    name!: string;

    @Column({ type: 'varchar', length: 50 })
    type!: string;

    @Column({ type: 'decimal', precision: 10, scale: 6, name: 'latitude_deg' })
    latitude_deg!: number;

    @Column({ type: 'decimal', precision: 11, scale: 6, name: 'longitude_deg' })
    longitude_deg!: number;

    @Column({ type: 'integer', nullable: true, name: 'elevation_ft' })
    elevation_ft!: number | null;

    @Column({ type: 'integer', name: 'city_id' })
    city_id!: number;

    @ManyToOne(() => City, (city) => city.airports, { eager: true })
    @JoinColumn({ name: 'city_id' })
    city!: City;
}
