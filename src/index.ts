import { Produto, ProdutoComum, ProdutoDigital, ProdutoPerecivel } from "./modelos/Produto";
import { ConexaoDatabase } from "./database/ConexaoDatabase";
import { ServicoEstoque, ServicoEstoqueComum, ServicoEstoqueDigital, ServicoEstoquePerecivel } from "./factories/ServicoEstoque";
import { OrdemBuilder } from "./builders/OrdemBuilder";
import { OrdemMovimentacao } from "./modelos/OrdemMovimentacao";
import { OperacaoEstoqueNacional, OperacaoEstoqueImportado } from "./factories/OperacaoEstoque";

function main() {
    // Exemplo de uso do padrão Singleton para a conexão com o banco de dados
    //
    const db = ConexaoDatabase.getInstancia();

    // Exemplo de uso do padrão Factory para criar tipos de produtos
    //Produto Comum (Mesa de Jantar)
    // Parâmetros: (id, nome, precoBase, estoque, pesoKg, dimensoes, descricao
    //
    const mesa = new ServicoEstoqueComum().processarCadastro({
        nome: "Mesa de Jantar",
        precoBase: 500,
        estoque: 10,
        pesoKg: 30,
        dimensoes: { largura: 1.5, altura: 0.75, profundidade: 0.9 },
        descricao: "Mesa de jantar de madeira maciça"
    });

    //Produto Perecível (Fardo de Leite Integral)
    // Parâmetros: (id, nome, precoBase, estoque, pesoKg, dataValidade, dimensoes, descricao
    //
    const leite = new ServicoEstoquePerecivel().processarCadastro({
        nome: "Fardo de Leite Integral",
        precoBase: 70,
        estoque: 50,
        pesoKg: 10,
        dataValidade: new Date("2026-12-31"),
        dimensoes: { largura: 0.5, altura: 0.3, profundidade: 0.4 },
        descricao: "Fardo de leite integral com 12 unidades"
    });

    //Produto Digital (Licença de Software de Desenho Digital)
    // Parâmetros: (id, nome, precoBase, estoque, descricao)
    //
    const software = new ServicoEstoqueDigital().processarCadastro({
        nome: "Licença de Software Desenho Digital",
        precoBase: 200,
        estoque: 100,
        descricao: "Licença de software para desenho digital"
    });

    //Listando Produtos e seus Atributos
    //
    console.log("PRODUTOS NO BANCO:");
    db.listarProdutos().forEach(produto => {
        console.log(
            `[ID #${produto.getId()}] ${produto.getNome()} | ` +
            `Preço Base: R$ ${produto.getPrecoBase().toFixed(2)} | ` +
            `Estoque: ${produto.getEstoque()} | ` +
            `Peso: ${produto.getPesoKg()}kg | ` +
            `Volume: ${produto.calcularEspaco().toFixed(4)}m³`
        );
    });

    // Exemplo de uso do padrão Prototype para clonar produtos
    //
    const mesaClone = mesa.clone();
    const leiteClone = leite.clone();
    const softwareClone = software.clone();

    mesaClone.setNome("Mesa de Jantar (20% OFF)");
    mesaClone.setPrecoBase(mesa.getPrecoBase() * 0.8); // Aplicando desconto de 20%
    mesaClone.setEstoque(5); // Novo estoque para o produto clonado

    leiteClone.setNome("Fardo de Leite Integral (Promoção)");
    leiteClone.setPrecoBase(leite.getPrecoBase() * 0.9); // Aplicando desconto de 10%
    leiteClone.setEstoque(30); // Novo estoque para o produto clonado

    softwareClone.setNome("Licença de Software Desenho Digital (Edição Especial)");
    softwareClone.setPrecoBase(software.getPrecoBase() * 1.5); // Aplicando aumento de 50% para edição especial
    softwareClone.setEstoque(50); // Novo estoque para o produto clonado

    db.salvarProduto(mesaClone);
    db.salvarProduto(leiteClone);
    db.salvarProduto(softwareClone);

    db.listarProdutos().forEach(produto => {
        console.log(
            `[ID #${produto.getId()}] ${produto.getNome()} | ` +
            `Preço Base: R$ ${produto.getPrecoBase().toFixed(2)} | ` +
            `Estoque: ${produto.getEstoque()} | ` +
            `Peso: ${produto.getPesoKg()}kg | ` +
            `Volume: ${produto.calcularEspaco().toFixed(4)}m³`
        );
    });

    // Exemplo de uso do padrão Builder para criar uma ordem de movimentação
    //
    const ordemEntradaBuilder = new OrdemBuilder("Entrada");
    const ordemEntrada = ordemEntradaBuilder
        .comRegraOperacional(new OperacaoEstoqueNacional())
        .adicionarItem(mesa, 5)
        .adicionarItem(leite, 20)
        .adicionarItem(software, 10)
        .build();

    db.salvarOrdem(ordemEntrada);
    ordemEntrada.exibirInformacoes();

    // Exemplo de uso do padrão Builder para criar uma ordem de saída com regra de operação importada
    //
    const ordemSaidaBuilder = new OrdemBuilder("Saída");
    const ordemSaida = ordemSaidaBuilder
        .comRegraOperacional(new OperacaoEstoqueImportado())
        .adicionarItem(mesa, 2)
        .adicionarItem(leite, 5)
        .build();

    db.salvarOrdem(ordemSaida);
    ordemSaida.exibirInformacoes();
    db.listarOrdens().forEach(ordem => {
            console.log(`\n Ordem ID: ${ordem.getId()} | Tipo: ${ordem.getTipo()} | Operação: ${ordem.getOperacao()}`);
            ordem.getItens().forEach(item => {
                console.log(
                    `- Produto: ${item.produto.getNome()} | Quantidade: ${item.quantidade} | ` +
                    `Valor Unitário Calculado: ${item.valorUnitarioCalculado !== undefined ? item.valorUnitarioCalculado.toFixed(2) : "N/A"}`
                );
            });
        }
    ); 

    //Verificando o estoque atualizado após as ordens de entrada e saída
    //
    db.listarProdutos().forEach(produto => {
        console.log(
            `[ID #${produto.getId()}] ${produto.getNome()} | ` +
            `Preço Base: R$ ${produto.getPrecoBase().toFixed(2)} | ` +
            `Estoque: ${produto.getEstoque()} | ` +
            `Peso: ${produto.getPesoKg()}kg | ` +
            `Volume: ${produto.calcularEspaco().toFixed(4)}m³`
        );
    });

    //Teste de operações com produtos clonados
    //
    const ordemEntradaClonadaBuilder = new OrdemBuilder("Entrada");
    const ordemEntradaClonada = ordemEntradaClonadaBuilder
        .comRegraOperacional(new OperacaoEstoqueNacional())
        .adicionarItem(mesaClone, 3)
        .adicionarItem(leiteClone, 10)
        .adicionarItem(softwareClone, 5)
        .build();
    
    db.salvarOrdem(ordemEntradaClonada);
    ordemEntradaClonada.exibirInformacoes();
    
}

main();