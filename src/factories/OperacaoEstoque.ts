//
// Interfaces de calculos e regras
//
import { Produto, ProdutoComum } from "../modelos/Produto";

export interface CalculadoraImposto {
    calcularImposto(precoBase: number): number;
}

export interface CalculadoraArmazenamento {
    calcularEspaco(espacoM3: number): number;
}

export interface CalculadoraPeso {
    calcularPeso(pesoKg: number): number;
}

export interface CalculadoraCustoTotal {
    calcularCustoFinal(produto: Produto): number;
}

//
//Familia de classes para produtos nacionais
//
export class ImpostoNacional implements CalculadoraImposto {
    calcularImposto(precoBase: number): number {
        return precoBase * 0.1; // 10% de imposto
    }
}

export class ArmazenamentoNacional implements CalculadoraArmazenamento {
    calcularEspaco(espacoM3: number): number {
        return espacoM3 * 2.00; // R$ 2,00 por m³
    }
}

export class PesoNacional implements CalculadoraPeso {
    calcularPeso(pesoKg: number): number {
        return pesoKg * 1.00; // R$ 1,00 por kg
    }
}

export class CustoTotalNacional implements CalculadoraCustoTotal {
    calcularCustoFinal(produto: ProdutoComum): number {
        const precoBase = produto.getPrecoBase();
        const imposto = new ImpostoNacional().calcularImposto(precoBase) * precoBase;
        const taxaPeso = new PesoNacional().calcularPeso(produto.getPesoKg());
        const taxaArmazenamento = new ArmazenamentoNacional().calcularEspaco(produto.calcularEspaco());
        return precoBase + imposto + taxaPeso + taxaArmazenamento;
    }
}

//
//Familia de classes para produtos importados
//
export class ImpostoImportado implements CalculadoraImposto {
    calcularImposto(precoBase: number): number {
        return precoBase * 0.6; // 60% de imposto
    }
}

export class ArmazenamentoImportado implements CalculadoraArmazenamento {
    calcularEspaco(espacoM3: number): number {
        return espacoM3 * 10.00; // R$ 10,00 por m³
    }
}

export class PesoImportado implements CalculadoraPeso {
    calcularPeso(pesoKg: number): number {
        return pesoKg * 5.00; // R$ 5,00 por kg
    }
}

export class CustoTotalImportado implements CalculadoraCustoTotal {
    calcularCustoFinal(produto: ProdutoComum): number {
        const precoBase = produto.getPrecoBase();
        const imposto = new ImpostoImportado().calcularImposto(precoBase) * precoBase;
        const taxaPeso = new PesoImportado().calcularPeso(produto.getPesoKg());
        const taxaArmazenamento = new ArmazenamentoImportado().calcularEspaco(produto.calcularEspaco());
        return precoBase + imposto + taxaPeso + taxaArmazenamento;
    }
}

//
// Interface de operações de estoque
//
export interface OperacaoEstoque {
    criarCalculadoraImposto(): CalculadoraImposto;
    criarCalculadoraArmazenamento(): CalculadoraArmazenamento;
    criarCalculadoraPeso(): CalculadoraPeso;
    criarCalculadoraCustoTotal(): CalculadoraCustoTotal;
}

//
//Fabrica de operações de estoque nacional
//
export class OperacaoEstoqueNacional implements OperacaoEstoque {
    criarCalculadoraImposto(): CalculadoraImposto {
        return new ImpostoNacional();
    }
    criarCalculadoraArmazenamento(): CalculadoraArmazenamento {
        return new ArmazenamentoNacional();
    }
    criarCalculadoraPeso(): CalculadoraPeso {
        return new PesoNacional();
    }
    criarCalculadoraCustoTotal(): CalculadoraCustoTotal {
        return new CustoTotalNacional();
    }
}

//
//Fabrica de operações de estoque importado
//
export class OperacaoEstoqueImportado implements OperacaoEstoque {
    criarCalculadoraImposto(): CalculadoraImposto {
        return new ImpostoImportado();
    }
    criarCalculadoraArmazenamento(): CalculadoraArmazenamento {
        return new ArmazenamentoImportado();
    }
    criarCalculadoraPeso(): CalculadoraPeso {
        return new PesoImportado();
    }
    criarCalculadoraCustoTotal(): CalculadoraCustoTotal {
        return new CustoTotalImportado();
    }
}