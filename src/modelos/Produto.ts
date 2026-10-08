//
// Implementação dos produtos e seus derivados
//
export abstract class Produto {
    private id: number = Math.floor(Math.random() * 1000);
    private nome: string;
    private precoBase: number;
    private estoque: number;
    private tipo: string;

    constructor(nome: string, precoBase: number, estoque: number, tipo: string) {
        this.nome = nome;
        this.precoBase = precoBase;
        this.estoque = estoque;
        this.tipo = tipo;
    }

    getId(): number { return this.id; }
    getNome(): string { return this.nome; }
    getPrecoBase(): number { return this.precoBase; }
    getEstoque(): number { return this.estoque; }
    getTipo(): string { return this.tipo; }

    exibirInformacoes(): void {
        console.log(`ID: ${this.id}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Preço Base: ${this.precoBase}`);
        console.log(`Estoque: ${this.estoque}`);
        console.log(`Tipo: ${this.tipo}`);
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

export class ProdutoPerecivel extends Produto {
    constructor(nome: string, precoBase: number, estoque: number) {
        super(nome, precoBase, estoque, "Perecível");
    }
    calcularEspaco(): number {
        return this.getEstoque() * 0.8;
    }
}