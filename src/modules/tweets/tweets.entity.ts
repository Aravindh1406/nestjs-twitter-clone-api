import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinTable, ManyToMany } from 'typeorm'
import { User } from '../users/user.entity';
import { Hashtag } from '../hashtag/hashtag.entity';

@Entity()
export class Tweets {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({
        type: 'text',
        nullable: false
    })
    text!: string;

    @Column({
        type: 'text',
        nullable: true
    })
    image?: string;

    @ManyToOne(() => User, (user) => user.tweets, { eager: true })
    user!: User;

    @ManyToMany(() => Hashtag, (hashtags) => hashtags.tweets, { eager: true })
    @JoinTable()
    hashtags?: Hashtag[];

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}