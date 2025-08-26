import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('components')
export class Component {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  type: string;

  @Column('jsonb')
  properties: Record<string, any>;
}