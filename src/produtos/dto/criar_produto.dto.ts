// DATA TRANSFER OBJECT
// Será um molde 

// export class CriarProdutoDto {
//     nome: string;
//     preco; number;

// }



import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CriarProdutoDto{
    @IsString() 
    @IsNotEmpty()
    nome:string;
    
    @IsNumber()
    preco:number;
}