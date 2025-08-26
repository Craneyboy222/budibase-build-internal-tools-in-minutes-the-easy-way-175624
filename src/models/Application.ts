import { Entity, PrimaryGeneratedColumn, Column, ManyToMany, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Component } from './Component';
import { Workflow } from './Workflow';
import { Template } from './Template';
import { Integration } from './Integration';

@Entity('applications')
export class Application {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  name: string;

  @ManyToMany(() => Component)
  components: Component[];

  @OneToMany(() => Workflow, workflow => workflow.application)
  workflows: Workflow[];

  @ManyToMany(() => Template)
  templates: Template[];

  @ManyToMany(() => Integration)
  integrations: Integration[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}