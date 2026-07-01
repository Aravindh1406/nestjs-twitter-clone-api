import { Entity, Column, PrimaryGeneratedColumn, ManyToMany, DeleteDateColumn } from 'typeorm'
import { Tweets } from '../tweets/tweets.entity';
@Entity()
export class Hashtag{
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: 'text',
    unique: true,
    nullable: false
  })
  name!: string;

  @ManyToMany(()=>Tweets, (tweet)=>tweet.hashtags,{onDelete:'CASCADE'})
  tweets!:Tweets[];

  @DeleteDateColumn()
  deletedAt!:Date;
}