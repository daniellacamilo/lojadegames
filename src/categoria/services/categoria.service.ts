import { HttpException, HttpStatus, Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { DeleteResult, ILike, LessThanOrEqual, MoreThanOrEqual, Repository } from "typeorm";
import { Categoria } from "../entities/categoria.entity";


@Injectable()
export class CategoriaService {
    constructor(
        @InjectRepository(Categoria)
        private categoriaRepository: Repository<Categoria>
    ) { }

    async findAll(): Promise<Categoria[]> {
        return await this.categoriaRepository.find({
            relations: {
                produto: true
            }
        });
    }

    async findById(id: number): Promise<Categoria> {

        let categoria = await this.categoriaRepository.findOne({
            where: {
                id
            },
            relations: {
                produto: true
            }
        });

        if (!categoria)
            throw new HttpException('Categoria não encontrada!', HttpStatus.NOT_FOUND);

        return categoria;
    }

    async findAllByDescricao(descricao: string): Promise<Categoria[]> {
        return await this.categoriaRepository.find({
            where: {
                descricao: ILike(`%${descricao}%`)
            },
            relations: {
                produto: true
            }
        })
    }

     // CONSULTA EXTRA 1: Categorias acima ou igual a determinado preço

    async findAllByPrecoMin(preco: number): Promise<Categoria[]> {
        // SELECT * FROM tb_categorias WHERE preco >= ?

        return this.categoriaRepository.find({
            where: {
                preco: MoreThanOrEqual(preco),
            },
            order: {
                preco: "ASC", // Ordena em ordem crescente de preco
            }
        })
    }

    // CONSULTA EXTRA 2: Categorias abaixo ou igual a determinado preço

    async findAllByPrecoMax(preco: number): Promise<Categoria[]> {
        // SELECT * FROM tb_categorias WHERE preco <= ?
        return this.categoriaRepository.find({
            where: {
                preco: LessThanOrEqual(preco),
            },
            order: {
                preco: "DESC", // Ordena em ordem decrescente de preco
            }
        })
    }

    async create(Categoria: Categoria): Promise<Categoria> {
        return await this.categoriaRepository.save(Categoria);
    }

    async update(categoria: Categoria): Promise<Categoria> {

        await this.findById(categoria.id);

        return await this.categoriaRepository.save(categoria);
    }

    async delete(id: number): Promise<DeleteResult> {

        await this.findById(id);

        return await this.categoriaRepository.delete(id);

    }

}