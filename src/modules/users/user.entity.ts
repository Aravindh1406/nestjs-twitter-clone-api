import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, DeleteDateColumn, OneToOne, JoinColumn, OneToMany } from 'typeorm';
import { Profile } from '../profile/profile.entity'
import { Tweets } from '../tweets/tweets.entity';
@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: 'varchar',
    length: 24,
    nullable: false
  })
  username!: string;

  @Column({
    type: 'varchar',
    length: 100,
    nullable: false,
    unique: true
  })
  email!: string;

  @Column({
    type: 'varchar',
    length: 255,
    nullable: false
  })
  password!: string;

  @OneToOne(()=>Profile, (profile)=>profile.user,
  { 
    cascade:['insert'] ,
    nullable: true
  })
  profile?:Profile | null;

  @OneToMany(()=>Tweets, (tweet)=>tweet.user)
  tweets?:Tweets[]

  @CreateDateColumn()
  createdAt!:Date;

  @UpdateDateColumn()
  updatedAt!:Date;

  @DeleteDateColumn()
  deletedAt!:Date;
}