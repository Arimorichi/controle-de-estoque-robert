//
// Implementação do padrão Builder para a criação de ordens de movimentação
//
import { Produto } from "../modelos/Produto";
import { OrdemMovimentacao } from "../modelos/OrdemMovimentacao";
import { OperacaoEstoque, CalculadoraCustoTotal, OperacaoEstoqueImportado, OperacaoEstoqueNacional } from "../factories/OperacaoEstoque";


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

        if (quantidade <= 0) {
            throw new Error("A quantidade deve ser maior que zero.");
        }

        this.ordem.adicionarItem(produto, quantidade);
        return this;
    }

        build(): OrdemMovimentacao {
        const itens = this.ordem.getItens();

        if (itens.length === 0) {
            throw new Error("A ordem de movimentação deve ter pelo menos um item.");
        }
        
        // Define a operação na ordem
        if (this.operacao) {
            const tipoOperacao = this.operacao instanceof OperacaoEstoqueImportado ? "Importado" : "Nacional";
            this.ordem.setOperacao(tipoOperacao);
        }

        // 1. Processa o cálculo de custos por item via Abstract Factory
        if (this.operacao) {
            const calculadora = this.operacao.criarCalculadoraCustoTotal() as CalculadoraCustoTotal;
            for (const item of itens) {
                const custoCalculado = calculadora.calcularCustoFinal(item.produto);
                item.valorUnitarioCalculado = custoCalculado;
            }
        }

        // 2. Atualiza os saldos de estoque e valida disponibilidade
        for (const item of itens) {
            const produto = item.produto;
            const quantidade = item.quantidade;

            if (this.ordem.getTipo() === "Entrada") {
                produto.setEstoque(produto.getEstoque() + quantidade);
            } else if (this.ordem.getTipo() === "Saída") {
                if (quantidade > produto.getEstoque()) {
                    throw new Error(`Estoque insuficiente para o produto '${produto.getNome()}'. Disponível: ${produto.getEstoque()}, Solicitado: ${quantidade}`);
                }
                produto.setEstoque(produto.getEstoque() - quantidade);
            }
        }

        return this.ordem;
    }

}