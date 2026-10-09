//
// Interfaces de calculos e regras
//
export interface CalculadoraImposto {
    calcularImposto(precoBase: number): number;
}

export interface CalculadoraArmazenamento {
    calcularEspaco(espacoM3: number): number;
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

//
// Interface de operações de estoque
//
export interface OperacaoEstoque {
    criarCalculadoraImposto(): CalculadoraImposto;
    criarCalculadoraArmazenamento(): CalculadoraArmazenamento;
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
}