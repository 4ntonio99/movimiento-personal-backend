import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('tabla_rang')
export class RangoEntity {
  @PrimaryColumn()
  id_unico: number;

  @Column({ nullable: true })
  nivel: string;

  @Column({ name: 'imp_nivel', nullable: true })
  imp_nivel: string;

  @Column({ name: 'imp_rang', type: 'text', nullable: true })
  imp_rang: string; 

  @Column({ name: 'imp_comp', type: 'text', nullable: true })
  imp_comp: string; 
}
