import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class CreditPackage {
  //properties related to packages an user can purchase

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({type: 'int'})
  credits: number;

  @Column({type: 'decimal', precision: 10, scale: 2})
  price: number;

  @Column()
  isActive: boolean;
}