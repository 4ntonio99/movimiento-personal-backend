import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('adscripciones') // Nombre de la tabla en MySQL
export class AdscripcionEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  legacyId: string;

  @Column()
  name: string; 
}
