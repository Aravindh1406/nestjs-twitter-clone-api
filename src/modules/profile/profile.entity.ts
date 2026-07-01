import { Entity, Column, PrimaryGeneratedColumn, OneToOne, JoinColumn } from 'typeorm'
import { User } from '../users/user.entity';
@Entity()
export class Profile{
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true
  })
  firstName?: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: true
  })
  lastName?: string;

  @Column({
    type: 'varchar',
    nullable: true
  })
  gender?: string;

  @Column({
    type: 'timestamp',
    nullable: true
  })
  dateOfBirth?: Date;

  @Column({
    type: 'text',
    nullable: true
  })
  bio?: string;

  @Column({
    type: 'text',
    nullable: true
  })
  profileImage?: string;

  @OneToOne(()=>User,(user)=>user.profile,{onDelete:'CASCADE'})
  @JoinColumn()
  user?:User;
}