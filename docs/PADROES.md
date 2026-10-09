Padrão Singleton:
onde? src/database/ConexaoDatabase.ts
Por quê? Garante uma única instancia da conexão com o banco de dados em toda a aplicação e fornecendo um ponto de acesso aos dados
dos produtos e das ordens de movimentações.

Padrão Factory Method:
onde? src/factories/ServicoEstoque.ts
Por quê? Define uma interface abstrata para criar prduto (criarProdutos) deixando as subclasses decidirem qual o tipo de produto
elas possam instanciar

Abstract Factory:
onde? src/factories/OperacaoEstoque.ts
Por quê? Fornece uma interface para criar as famílias de objetos relacionados (calculadora de impostos, preco de armazenamento,
preço do peso e custo total), separando as regras para as operações Nacional ou Importado, ou outras futuras.

Builder?
onde? src/builders/OrdemBuilder.ts
Por quê? Separa a contrução das ordens de movimentação (OrdemMovimentacao) do resultado final para associar regras operacionais,
adicionar itens, e fazer validações de estoque, para depois, gerar o obejto pelo build()

Prototype?
onde? src/modelos/Produto.ts
Por quê? Da a habilidade de duplicar instancias pelo metodo clone(), para reaproveitar e configurar seus atributos, criando novas
variações no estoque, sem precisar criar uma nova instancia do zero