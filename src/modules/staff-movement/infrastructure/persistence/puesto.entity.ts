import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('puestos')
export class PuestoEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  legacyId: string;

  @Column()
  name: string;
}