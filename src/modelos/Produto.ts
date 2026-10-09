//
// Implementação dos produtos e seus derivados
//
export abstract class Produto {
    private static contadorId: number = 1;

    private id: number;
    private nome: string;
    private precoBase: number;
    private estoque: number;
    private pesoKg: number;
    private descricao: string;

    constructor(nome: string, precoBase: number, estoque: number, pesoKg: number, descricao: string) {
        this.nome = nome;
        this.precoBase = precoBase;
        this.estoque = estoque;
        this.pesoKg = pesoKg;
        this.descricao = descricao;
        this.id = Produto.contadorId++;
    }

    getId(): number { return this.id; }
    getNome(): string { return this.nome; }
    getPrecoBase(): number { return this.precoBase; }
    getEstoque(): number { return this.estoque; }
    getDescricao(): string { return this.descricao; }
    getPesoKg(): number { return this.pesoKg; }

    setNome(novoNome: string): void { this.nome = novoNome; }
    setPrecoBase(novoPreco: number): void { this.precoBase = novoPreco; }
    setEstoque(novoEstoque: number): void { this.estoque = novoEstoque; }
    setDescricao(novaDescricao: string): void { this.descricao = novaDescricao; }
    setPesoKg(novoPeso: number): void { this.pesoKg = novoPeso; }
    
    exibirInformacoes(): void {
        console.log(`ID: ${this.id}`);
        console.log(`Nome: ${this.nome}`);
        console.log(`Preço Base: ${this.precoBase}`);
        console.log(`Estoque: ${this.estoque}`);
        console.log(`Descrição: ${this.descricao}`);
    }

    //padrão Prototype
    abstract clone(): Produto;

    abstract calcularEspaco(): number;

}

export class ProdutoComum extends Produto {
    private dimensoes: { largura: number; altura: number; profundidade: number };

    constructor(
        nome: string, 
        precoBase: number, 
        estoque: number, 
        pesoKg: number,
        dimensoes: { largura: number; altura: number; profundidade: number },
        descricao: string
    ) {
        super(nome, precoBase, estoque, pesoKg, descricao);
        this.dimensoes = dimensoes;
    }

    getDimensoes(): { largura: number; altura: number; profundidade: number } {
        return this.dimensoes;
    }

    clone(): ProdutoComum {
        return new ProdutoComum(
            `${this.getNome()} (Cópia)`,
            this.getPrecoBase(),
            this.getEstoque(),
            this.getPesoKg(),
            { ...this.dimensoes },
            this.getDescricao()
        );
    }

    calcularEspaco(): number {
        return this.getEstoque() * (this.dimensoes.largura * this.dimensoes.altura * this.dimensoes.profundidade);
    }
}

export class ProdutoDigital extends Produto {
    constructor(nome: string, precoBase: number, estoque: number, descricao: string) {
        super(nome, precoBase, estoque, 0, descricao);
    }

    clone(): ProdutoDigital {
        return new ProdutoDigital(
            `${this.getNome()} (Cópia)`,
            this.getPrecoBase(),
            this.getEstoque(),
            this.getDescricao()
        );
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
        dimensoes: { largura: number; altura: number; profundidade: number },
        descricao: string
    ) {
        super(nome, precoBase, estoque, pesoKg, dimensoes, descricao);
    }

    getDataValidade(): Date {
            return this.dataValidade;
        }

    
    clone(): ProdutoPerecivel {
        return new ProdutoPerecivel(
            `${this.getNome()} (Cópia)`,
            this.getPrecoBase(),
            this.getEstoque(),
            this.getPesoKg(),
            new Date(this.dataValidade.getTime()),
            { ...this.getDimensoes() },
            this.getDescricao()
        );
    }

   
}