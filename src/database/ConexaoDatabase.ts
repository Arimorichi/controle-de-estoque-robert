//
// Implementação da conexão com o banco de dados (simulada)
//
import { Produto } from "../modelos/Produto";
import { OrdemMovimentacao } from "../modelos/OrdemMovimentacao";

export class ConexaoDatabase {
    private static instancia: ConexaoDatabase;
    private produtos: Produto[] = [];
    private ordens: OrdemMovimentacao[] = [];
    private constructor() {}

    static getInstancia(): ConexaoDatabase {
        if (!ConexaoDatabase.instancia) {
            ConexaoDatabase.instancia = new ConexaoDatabase();
        }
        return ConexaoDatabase.instancia;
    }

    // Operações de CRUD simuladas para produtos
    //
    salvarProduto(produto: Produto): void {
        this.produtos.push(produto);
        console.log(`Produto ${produto.getNome()} salvo no banco de dados.`);
    }

    removerProduto(id: number): void {
        const index = this.produtos.findIndex(p => p.getId() === id);
        if (index !== -1) {
            this.produtos.splice(index, 1);
            console.log(`Produto com ID ${id} removido do banco de dados.`);
        }
    }

    listarProdutos(): Produto[] {
        console.log("\n Listando produtos no banco de dados:");
        return this.produtos;
    }

    atualizarProduto(id: number, produto: Produto): void {
        const index = this.produtos.findIndex(p => p.getId() === id);
        if (index !== -1) {
            this.produtos[index] = produto;
            console.log(`Produto com ID ${id} atualizado no banco de dados.`);
        }
    }

    // Operações de CRUD simuladas para ordens de movimentação
    //
    salvarOrdem(ordem: OrdemMovimentacao): void {
        this.ordens.push(ordem);
        console.log(`\n Ordem de movimentação do tipo ${ordem.getTipo()} e operação ${ordem.getOperacao()} salva no banco de dados.`);
    }

    listarOrdens(): OrdemMovimentacao[] {
        console.log("\n Listando ordens de movimentação no banco de dados:");
        return this.ordens;
    }

    removerOrdem(id: number): void {
        const index = this.ordens.findIndex(o => o.getId() === id);
        if (index !== -1) {
            this.ordens.splice(index, 1);
            console.log(`Ordem de movimentação com ID ${id} removida do banco de dados.`);
        }
    }

    atualizarOrdem(id: number, ordem: OrdemMovimentacao): void {
        const index = this.ordens.findIndex(o => o.getId() === id);
        if (index !== -1) {
            this.ordens[index] = ordem;
            console.log(`Ordem de movimentação com ID ${id} atualizada no banco de dados.`);
        }
    }
}