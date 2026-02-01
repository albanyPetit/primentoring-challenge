import { Entity, Column, PrimaryGeneratedColumn, OneToMany, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { User } from "src/users/entities/user.entity";
import { BookingStatus } from "../enums/booking-status.enum";

@Entity()
export class Booking {

  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User)
  @JoinColumn({name: 'menteeId'})
  userMentee: User;

  @ManyToOne(() => User)
  @JoinColumn({name: 'mentorId'})
  userMentor: User;

  @Column({type: 'timestamp'})
  scheduledAt: Date

  @Column({
    type: 'int',
    enum: [30,60],
    default: 30
  })
  duration: number;

  @Column()
  creditsUsed: number;

  @Column({type: 'enum', enum: BookingStatus, default: BookingStatus.CONFIRMED})
  status: BookingStatus;

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}