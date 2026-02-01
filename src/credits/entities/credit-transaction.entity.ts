import { User } from 'src/users/entities/user.entity';
import { CreditTransactionType } from './../enums/credit-transaction-type.enum';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, JoinColumn, ManyToOne} from "typeorm";

@Entity()
export class CreditTransaction {

  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne( () => User, (User) => User.id)
  @JoinColumn({name: 'userId'})
  user: User;

  @Column({type: 'int'})
  amount: number;

  @Column({type: 'enum', enum: CreditTransactionType})
  type: CreditTransactionType;

  @Column()
  referenceId: number;

  @Column()
  description: string;

  @CreateDateColumn()
  createdAt: Date
}