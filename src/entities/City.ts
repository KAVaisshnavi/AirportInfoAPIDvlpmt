import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn } from 'typeorm';
import { Country } from './Country';
import { Airport } from './Airport';

@Entity('cities')
export class City {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ type: 'varchar', length: 255 })
    name!: string;

    @Column({ type: 'integer', name: 'country_id' })
    country_id!: number;

    @Column({ type: 'boolean', name: 'is_active', default: true })
    is_active!: boolean;

    @Column({ type: 'decimal', precision: 10, scale: 6 })
    lat!: number;

    @Column({ type: 'decimal', precision: 10, scale: 6 })
    long!: number;

    @ManyToOne(() => Country, (country) => country.cities)
    @JoinColumn({ name: 'country_id' })
    country!: Country;

    @OneToMany(() => Airport, (airport) => airport.city)
    airports!: Airport[];
}
