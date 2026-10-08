//
// Implementação da conexão com o banco de dados (simulada)
//
import { Produto } from "../modelos/Produto";


export class ConexaoDatabase {
    private static instancia: ConexaoDatabase;
    private produtos: Produto[] = [];
    private constructor() {}

    static getInstancia(): ConexaoDatabase {
        if (!ConexaoDatabase.instancia) {
            ConexaoDatabase.instancia = new ConexaoDatabase();
        }
        return ConexaoDatabase.instancia;
    }

    salvar(produto: Produto): void {
        this.produtos.push(produto);
        console.log(`Produto ${produto.getNome()} salvo no banco de dados.`);
    }

    remover(id: number): void {
        const index = this.produtos.findIndex(p => p.getId() === id);
        if (index !== -1) {
            this.produtos.splice(index, 1);
            console.log(`Produto com ID ${id} removido do banco de dados.`);
        }
    }

    listar(): Produto[] {
        return this.produtos;
    }

    atualizar(id: number, produto: Produto): void {
        const index = this.produtos.findIndex(p => p.getId() === id);
        if (index !== -1) {
            this.produtos[index] = produto;
            console.log(`Produto com ID ${id} atualizado no banco de dados.`);
        }
    }
}