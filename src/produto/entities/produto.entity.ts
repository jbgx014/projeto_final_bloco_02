import { Categoria } from './../../categoria/entities/categoria.entity';
import { IsNotEmpty } from "class-validator";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";


@Entity({name: "tb_produtos"})
export class Produto {

    @PrimaryGeneratedColumn()
    id!: number;

    @IsNotEmpty()
    @Column({length: 255, nullable: false})
    nome!: string;

    @IsNotEmpty()
    @Column({length: 255, nullable: false})    
    marca!: string;

    @IsNotEmpty()
    @Column({type: Date, nullable: false})
    dataValidade!: Date;

    @IsNotEmpty()
    @Column({ type: 'decimal', precision: 10, scale: 2, nullable: false })
    preco!: number;

    @ManyToOne(() => Categoria, (categoria) => categoria.produto, {
        onDelete: "CASCADE"
    })
    categoria!: Categoria;
}