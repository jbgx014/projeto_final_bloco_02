import { Categoria } from './../entities/categoria.entity';
import { Body, Controller, HttpStatus, Get, HttpCode, Param, ParseIntPipe, Post, Put, Delete } from "@nestjs/common";
import { CategoriaService } from "../services/categoria.service";

@Controller("/categorias")
export class CategoriaController {
    constructor(private readonly categoriaService: CategoriaService) { }

    @Get()
    @HttpCode(HttpStatus.OK)
    findAll(): Promise<Categoria[]> {
        return this.categoriaService.findAll();
    }

    @Get('/:id')
    @HttpCode(HttpStatus.OK)
    findById(@Param('id', ParseIntPipe) id: number): Promise<Categoria> {
        return this.categoriaService.findById(id);
    }

    @Get('/nomeCategoria/:nomeCategoria')
    @HttpCode(HttpStatus.OK)
    findByNomeCategoria(@Param('nomeCategoria') nomeCategoria: string): Promise<Categoria[]> {
        return this.categoriaService.findByNomeCategoria(nomeCategoria);
    }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(@Body() categoria: Categoria): Promise<Categoria> {
        return this.categoriaService.create(categoria);
    }

    @Put()
    @HttpCode(HttpStatus.OK)
    update(@Body() categoria: Categoria): Promise<Categoria> {
        return this.categoriaService.update(categoria);
    }

    @Delete('/:id')
    @HttpCode(HttpStatus.NO_CONTENT)
    delete(@Param('id', ParseIntPipe) id: number){
        return this.categoriaService.delete(id);
    }



}