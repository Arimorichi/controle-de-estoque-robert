//
// Implementação do serviço de estoque
//
import { Produto, ProdutoComum, ProdutoDigital, ProdutoPerecivel } from "../modelos/Produto";
import { ConexaoDatabase } from "../database/ConexaoDatabase";

export abstract class ServicoEstoque {
    protected abstract criarProduto(dados: any): Produto;
    processarCadastro(dados: any): Produto{
        const produto = this.criarProduto(dados);
        ConexaoDatabase.getInstancia().salvarProduto(produto);
        return produto;

    }
    
    removerProduto(id: number): void{
        ConexaoDatabase.getInstancia().removerProduto(id);
    }

    atualizarProduto(id: number, dados: any): Produto {
        const produto = this.criarProduto(dados);
        ConexaoDatabase.getInstancia().atualizarProduto(id, produto);
        return produto;
    }
}

export class ServicoEstoqueComum extends ServicoEstoque {
    protected criarProduto(dados: { 
        nome: string; 
        precoBase: number; 
        estoque: number; pesoKg: 
        number; dimensoes: { largura: number; altura: number; profundidade: number }; 
        descricao: string 
    }): Produto {
        return new ProdutoComum(dados.nome, dados.precoBase, dados.estoque, dados.pesoKg, dados.dimensoes, dados.descricao);
    }
}

export class ServicoEstoqueDigital extends ServicoEstoque {
    protected criarProduto(dados: { 
        nome: string; 
        precoBase: number; 
        estoque: number; 
        descricao: string 
    }): Produto {
        return new ProdutoDigital(dados.nome, dados.precoBase, dados.estoque, dados.descricao);
    }
}

export class ServicoEstoquePerecivel extends ServicoEstoque {
    protected criarProduto(dados: { 
        nome: string; 
        precoBase: number; 
        estoque: number; 
        pesoKg: number; 
        dataValidade: Date; 
        dimensoes: { largura: number; altura: number; profundidade: number };
        descricao: string 
    }): Produto {
        return new ProdutoPerecivel(dados.nome, dados.precoBase, dados.estoque, dados.pesoKg, dados.dataValidade, dados.dimensoes, dados.descricao);
    }
}