//
// Implementação dos produtos e seus derivados
//
export abstract class Produto {
    private id: number = Math.floor(Math.random() * 1000);
    private nome: string;
    private precoBase: number;
    private estoque: number;
    private descricao: string;

    constructor(nome: string, precoBase: number, estoque: number, descricao: string) {
        this.nome = nome;
        this.precoBase = precoBase;
        this.estoque = estoque;
        this.descricao = descricao;
    }

    getId(): number { return this.id; }
    getNome(): string { return this.nome; }
    getPrecoBase(): number { return this.precoBase; }
    getEstoque(): number { return this.estoque; }
    getDescricao(): string { return this.descricao; }

    exibirInformacoes(): void {
        console.log(`ID: ${this.id}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Preço Base: ${this.precoBase}`);
        console.log(`Estoque: ${this.estoque}`);
        console.log(`Descrição: ${this.descricao}`);
    }

    abstract calcularEspaco(): number;

}

export class ProdutoComum extends Produto {
    private pesoKg: number;
    private dimensoes: { largura: number; altura: number; profundidade: number };

    constructor(
        nome: string, 
        precoBase: number, 
        estoque: number, 
        pesoKg: number,
        dimensoes: { largura: number; altura: number; profundidade: number }
    ) {
        super(nome, precoBase, estoque, "Comum");
        this.pesoKg = pesoKg;
        this.dimensoes = dimensoes;
    }
    getPesoKg(): number { return this.pesoKg; }

    calcularEspaco(): number {
        return this.getEstoque() * (this.dimensoes.largura * this.dimensoes.altura * this.dimensoes.profundidade);
    }
}

export class ProdutoDigital extends Produto {
    constructor(nome: string, precoBase: number, estoque: number) {
        super(nome, precoBase, estoque, "Digital");
    }
    calcularEspaco(): number {
        return 0;   
    }
}

export class ProdutoPerecivel extends ProdutoComum {
    constructor(
        nome: string, 
        precoBase: number, 
        estoque: number, 
        pesoKg: number, 
        private dataValidade: Date,
        dimensoes: { largura: number; altura: number; profundidade: number }
    ) {
        super(nome, precoBase, estoque, pesoKg, dimensoes);
    }
    getDataValidade(): Date {
        return this.dataValidade;
    }
}