
//
// Implementação da conexão com o banco de dados (simulada)
//
class ConexaoDatabase {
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
//
// Implementação do serviço de estoque
//
abstract class ServicoEstoque {
    protected abstract criarProduto(dados: any): Produto;
    processarCadastro(dados: any): Produto{
        const produto = this.criarProduto(dados);
        ConexaoDatabase.getInstancia().salvar(produto);
        return produto;

    }
    
    removerProduto(id: number): void{
        ConexaoDatabase.getInstancia().remover(id);
    }

    atualizarProduto(id: number, dados: any): Produto {
        const produto = this.criarProduto(dados);
        ConexaoDatabase.getInstancia().atualizar(id, produto);
        return produto;
    }
}

class ServicoEstoqueComum extends ServicoEstoque {
    protected criarProduto(dados: { nome: string; precoBase: number; estoque: number; pesoKg: number; dimensoes: { largura: number; altura: number; profundidade: number } }): Produto {
        return new ProdutoComum(dados.nome, dados.precoBase, dados.estoque, dados.pesoKg, dados.dimensoes);
    }
}

class ServicoEstoqueDigital extends ServicoEstoque {
    protected criarProduto(dados: { nome: string; precoBase: number; estoque: number }): Produto {
        return new ProdutoDigital(dados.nome, dados.precoBase, dados.estoque);
    }
}

class ServicoEstoquePerecivel extends ServicoEstoque {
    protected criarProduto(dados: { nome: string; precoBase: number; estoque: number }): Produto {
        return new ProdutoPerecivel(dados.nome, dados.precoBase, dados.estoque);
    }
}

//
// Implementação dos produtos e seus derivados
//
abstract class Produto {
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

class ProdutoComum extends Produto {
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

class ProdutoDigital extends Produto {
    constructor(nome: string, precoBase: number, estoque: number) {
        super(nome, precoBase, estoque, "Digital");
    }
    calcularEspaco(): number {
        return 0;   
    }
}

class ProdutoPerecivel extends Produto {
    constructor(nome: string, precoBase: number, estoque: number) {
        super(nome, precoBase, estoque, "Perecível");
    }
    calcularEspaco(): number {
        return this.getEstoque() * 0.8;
    }
}

//
// Implementação da movimentação de estoque
//

class OrdemMovimentacao {
    private id: number = Math.floor(Math.random() * 1000);
    private itens: { produto: Produto; quantidade: number }[] = [];
    private tipo: "Entrada" | "Saída";

    constructor(tipo: "Entrada" | "Saída") {
        this.tipo = tipo;
    }

    getId(): number { return this.id; }
    getTipo(): "Entrada" | "Saída" { return this.tipo; }
    getItens(): ReadonlyArray<{ produto: Produto; quantidade: number }> { return this.itens; }

    adicionarItem(produto: Produto, quantidade: number): void {
        this.itens.push({ produto, quantidade });
    }

    exibirInformacoes(): void {
        console.log(`Ordem de Movimentação ID: ${this.id}`);
        console.log(`Tipo: ${this.tipo}`);
        console.log("Itens:");
        this.itens.forEach((item) => {
            console.log(`  - (${item.produto.getId()})-${item.produto.getNome()}: ${item.quantidade} unidades`);
        });
    }

}

class OrdemBuilder {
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
