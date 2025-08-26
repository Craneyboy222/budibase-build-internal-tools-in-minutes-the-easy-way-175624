import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { Application } from './Application';

@Entity('integrations')
export class Integration {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  type: string;

  @Column()
  apiEndpoint: string;

  @ManyToMany(() => Application, application => application.integrations)
  applications: Application[];
}