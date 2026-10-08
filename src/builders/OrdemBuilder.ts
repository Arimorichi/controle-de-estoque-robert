//
// Implementação do padrão Builder para a criação de ordens de movimentação
//
import { Produto } from "../modelos/Produto";
import { OrdemMovimentacao } from "../modelos/OrdemMovimentacao";


export class OrdemBuilder {
    private ordem: OrdemMovimentacao;

    constructor(tipo: "Entrada" | "Saída") {
        this.ordem = new OrdemMovimentacao(tipo);
    }

    adicionarItem(produto: Produto, quantidade: number): OrdemBuilder {
        if (quantidade <= 0) {
            throw new Error("A quantidade deve ser maior que zero.");
        }

        if (this.ordem.getTipo() === "Saída" && quantidade > produto.getEstoque()) {
            throw new Error(`Estoque insuficiente para o produto ${produto.getNome()}.`);
        }

        this.ordem.adicionarItem(produto, quantidade);
        return this;
    }

    build(): OrdemMovimentacao {
        if (this.ordem.getItens().length === 0) {
            throw new Error("A ordem de movimentação deve ter pelo menos um item.");
        }

        return this.ordem;
    }
}