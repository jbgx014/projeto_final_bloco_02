import { Column, Entity, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import { IsNotEmpty } from "class-validator";
import { Produto } from "../../produto/entities/produto.entity";


@Entity({name: "tb_categorias"})
export class Categoria {

    @PrimaryGeneratedColumn()
    id!: number;

    @IsNotEmpty()
    @Column({length: 100, nullable: false})
    nomeCategoria!: string;

    @OneToMany(() => Produto, (produto) => produto.categoria)
    produto!: Produto[];
}