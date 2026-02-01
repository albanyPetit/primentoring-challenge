import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from "typeorm";
import { User } from "src/users/entities/user.entity";

@Entity()
export class UserCredit {
  //properties for tracking user's credit balance

  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne( () => User, (User) => User.id)
  @JoinColumn({name: 'userId'})
  user: User;

  @Column({ type: 'int', default: 0})
  balance: number;

  @Column({ type: 'int', default: 0})
  totalPurchased: number;

  @Column({ type: 'int', default: 0})
  totalUsed: number;
}