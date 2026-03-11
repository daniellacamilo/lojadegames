import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Tema } from "../../tema/entities/tema.entity";

@Entity({name: "tb_produto"})
export class Produto {

    @PrimaryGeneratedColumn()       
    id: number 

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    titulo: string 

    @IsNotEmpty()
    @Column({length: 1000, nullable: false})
    texto: string 

    @UpdateDateColumn()
    data: Date

    @ManyToOne(() => Tema, (tema) => tema.produto, {
        onDelete: "CASCADE"
    })
    tema: Tema

}