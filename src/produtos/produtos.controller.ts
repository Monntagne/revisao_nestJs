import { Controller, Body, Get, Post } from '@nestjs/common';

//depois de programar a resposta do service, podemos importa-lo
import { ProdutosService } from './produtos.service';
//Importando o molde DTO para a criação de produtos
import { CriarProdutoDto } from './dto/criar_produto.dto';

@Controller('produtos')
export class ProdutosController {
    constructor(private readonly produtosService: ProdutosService){}
    @Get()
    listar(){
        return this.produtosService.listar();
    }

     @Post()

    // criar(){
    //     return "post funcionando"
    // }
    criar(@Body() produto:CriarProdutoDto){
        return produto;
    }
}
