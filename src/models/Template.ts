import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('templates')
export class Template {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column('jsonb')
  structure: Record<string, any>;
}