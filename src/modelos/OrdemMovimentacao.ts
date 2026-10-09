//
// Implementação do modelo de Ordem de Movimentação
//
import { Produto } from "./Produto";

export class OrdemMovimentacao {
    private static contadorId: number = 1;
    private id: number;
    private itens: { produto: Produto; quantidade: number, valorUnitarioCalculado?: number }[] = [];
    private tipo: "Entrada" | "Saída";

    constructor(tipo: "Entrada" | "Saída") {
        this.tipo = tipo;
        this.id = OrdemMovimentacao.contadorId++;
    }

    getId(): number { return this.id; }
    getTipo(): "Entrada" | "Saída" { return this.tipo; }
    getItens(): ReadonlyArray<{ produto: Produto; quantidade: number, valorUnitarioCalculado?: number }> { return this.itens; }

    adicionarItem(produto: Produto, quantidade: number): void {
        this.itens.push({ produto, quantidade });
    }

    exibirInformacoes(): void {
        console.log(`Ordem de Movimentação ID: ${this.id}`);
        console.log(`Tipo: ${this.tipo}`);
        console.log("Itens:");
        this.itens.forEach((item) => {
            console.log(`  - (${item.produto.getId()})-${item.produto.getNome()}: ${item.quantidade} unidades - Valor Unitário Calculado: ${item.valorUnitarioCalculado !== undefined ? item.valorUnitarioCalculado.toFixed(2) : "N/A"}`);
        });
    }

}