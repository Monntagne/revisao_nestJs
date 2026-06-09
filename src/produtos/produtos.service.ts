import { Injectable } from '@nestjs/common';

@Injectable()
export class ProdutosService {
    listar(){
        return "Produtos vindo do servidor"
    }
    criar(){
        return"Post criado"
    }
}
