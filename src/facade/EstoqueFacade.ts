import { ConexaoDatabase } from "../database/ConexaoDatabase";
import { OrdemBuilder } from "../builders/OrdemBuilder";
import { ServicoEstoqueComum, ServicoEstoqueDigital, ServicoEstoquePerecivel } from "../factories/ServicoEstoque";
import { OperacaoEstoqueNacional, OperacaoEstoqueImportado } from "../factories/OperacaoEstoque";
import { OrdemMovimentacao } from "../modelos/OrdemMovimentacao";
import { Produto } from "../modelos/Produto";

export class EstoqueFacade {
    private db = ConexaoDatabase.getInstancia();

    criarProdutoComum(
        nome: string,
        precoBase: number,
        estoque: number,
        pesoKg: number,
        dimensoes: { largura: number; altura: number; profundidade: number },
        descricao: string
    ) : Produto {
        const servico = new ServicoEstoqueComum();
        const produto = servico.processarCadastro({ nome, precoBase, estoque, pesoKg, dimensoes, descricao });
        this.db.salvarProduto(produto);
        return produto;
    }

    criarProdutoPerecivel(
        nome: string,
        precoBase: number,
        estoque: number,
        pesoKg: number,
        dataValidade: Date,
        dimensoes: { largura: number; altura: number; profundidade: number },
        descricao: string
    ) : Produto {
        const servico = new ServicoEstoquePerecivel();
        const produto = servico.processarCadastro({ nome, precoBase, estoque, pesoKg, dataValidade, dimensoes, descricao });
        this.db.salvarProduto(produto);
        return produto;
    }

    criarProdutoDigital(
        nome: string,
        precoBase: number,
        estoque: number,
        descricao: string
    ) : Produto {
        const servico = new ServicoEstoqueDigital();
        const produto = servico.processarCadastro({ nome, precoBase, estoque, descricao });
        this.db.salvarProduto(produto);
        return produto;
    }

    processarOrdemMovimentacao(
        tipoOrdem: "Entrada" | "Saída",
        origem: "Nacional" | "Importado",
        itens: { produto: Produto; quantidade: number }[]
    ) : OrdemMovimentacao {
        const operacao = origem === "Nacional"
            ? new OperacaoEstoqueNacional()
            : new OperacaoEstoqueImportado();
        
        const builder = new OrdemBuilder(tipoOrdem);
        builder.comRegraOperacional(operacao);

        for (const item of itens) {
            builder.adicionarItem(item.produto, item.quantidade);
        }

        const ordem = builder.build();
        this.db.salvarOrdem(ordem);
        return ordem;
    }

}