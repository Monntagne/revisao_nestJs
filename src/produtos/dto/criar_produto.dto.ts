// DATA TRANSFER OBJECT
// Será um molde 

// export class CriarProdutoDto {
//     nome: string;
//     preco; number;

// }



import { isNotEmpty, IsNotEmpty, isNumber, IsNumber, isString } from "class-validator";

export class CriarProdutoDto{
    @isString() 
    @isNotEmpty()
    nome:string;
    
    @isNumber()
    preco:number;
}