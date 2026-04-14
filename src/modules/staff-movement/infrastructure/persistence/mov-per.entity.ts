import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('mov_per')
export class MovPerEntity {
  @PrimaryColumn()
  id_unico: number;

  @Column({ nullable: true })
  folio: string;

  @Column({ name: 'fec_mov', nullable: true })
  fec_mov: string;

  @Column({ name: 'no_qna', nullable: true })
  no_qna: string;

  @Column({ name: 'tip_mov', nullable: true })
  tip_mov: string;

  @Column({ nullable: true })
  rfc: string;

  @Column({ name: 'ads_ant', nullable: true })
  ads_ant: string;

  @Column({ name: 'ads_act', nullable: true })
  ads_act: string;

  @Column({ nullable: true })
  puesto: string;

  @Column({ nullable: true })
  rango: string;

  @Column({ name: 'percep_a', type: 'text', nullable: true })
  percep_a: string; 

  @Column({ nullable: true })
  nombre: string;

  @Column({ nullable: true })
  sexo: string;

  @Column({ name: 'tip_con', nullable: true })
  tip_con: string;

  @Column({ nullable: true })
  tipo: string;

  @Column({ nullable: true })
  cves: string;

  @Column({ type: 'text', nullable: true })
  imp: string;

  @Column({ name: 'f_alta', nullable: true })
  f_alta: string;

  @Column({ name: 'f_term', nullable: true })
  f_term: string;

  @Column({ nullable: true })
  reemp: string;

  @Column({ name: 'h_mat', nullable: true })
  h_mat: string;

  @Column({ name: 'h_ves', nullable: true })
  h_ves: string;

  @Column({ nullable: true })
  horario: string;

  @Column({ nullable: true })
  tarj: string;

  @Column({ name: 'cta_ban', nullable: true })
  cta_ban: string;

  @Column({ nullable: true })
  docum_ok: string;

  @Column({ name: 'tot_per', type: 'text', nullable: true })
  tot_per: string;

  @Column({ nullable: true })
  curp: string;

  @Column({ type: 'text', nullable: true })
  obs: string;
}
