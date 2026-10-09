//
// Implementação do padrão Builder para a criação de ordens de movimentação
//
import { Produto } from "../modelos/Produto";
import { OrdemMovimentacao } from "../modelos/OrdemMovimentacao";
import { OperacaoEstoque, CalculadoraCustoTotal } from "../factories/OperacaoEstoque";


export class OrdemBuilder {
    private ordem: OrdemMovimentacao;
    private operacao?: OperacaoEstoque

    constructor(tipo: "Entrada" | "Saída") {
        this.ordem = new OrdemMovimentacao(tipo);
    }

    comRegraOperacional(operacao: OperacaoEstoque): OrdemBuilder {
        this.operacao = operacao;
        return this;
    }

    adicionarItem(produto: Produto, quantidade: number): OrdemBuilder {

        let precoUnitario = produto.getPrecoBase();
        if (quantidade <= 0) {
            throw new Error("A quantidade deve ser maior que zero.");
        }

        if (this.ordem.getTipo() === "Saída" && quantidade > produto.getEstoque()) {
            throw new Error(`Estoque insuficiente para o produto ${produto.getNome()}.`);
        }

        if (this.operacao) {
            const calculadora = this.operacao.criarCalculadoraCustoTotal() as CalculadoraCustoTotal;
            precoUnitario = calculadora.calcularCustoFinal(produto);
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