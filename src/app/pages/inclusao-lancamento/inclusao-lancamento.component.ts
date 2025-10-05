import { Component } from '@angular/core';

@Component({
  selector: 'app-inclusao-lancamento',
  templateUrl: './inclusao-lancamento.component.html',
  styleUrls: ['./inclusao-lancamento.component.css']
})
export class InclusaoLancamentoComponent {
campos = [
    { nome: 'Receita Bruta de Serviços', tipo: 'input' },
    { nome: '(–) Deduções diretas', tipo: 'input' },
    { nome: '= Receita Líquida', tipo: 'calc' },
    { nome: 'Custos Diretos dos Projetos', tipo: 'titulo' },
    { nome: '– Horas de profissionais alocados na produção', tipo: 'input' },
    { nome: '– Custo de matéria prima (GCP)', tipo: 'input' },
    { nome: '= Lucro Bruto', tipo: 'calc' },
    { nome: 'Despesas Operacionais', tipo: 'titulo' },
    { nome: '– Despesas Administrativas', tipo: 'input' },
    { nome: '– Despesas Comerciais', tipo: 'input' },
    { nome: '= Resultado Operacional', tipo: 'calc' },
    { nome: 'Resultado Antes do IR/CSLL', tipo: 'calc' },
    { nome: '– Imposto sobre Lucro', tipo: 'input' },
    { nome: '= Lucro Líquido do Exercício', tipo: 'calc' }
  ];

  valores: { [key: string]: number } = {};

  constructor() {
    const salvo = localStorage.getItem('dreValores');
    if (salvo) {
      this.valores = JSON.parse(salvo);
    }
  }

  calcular(nome: string): number {
    switch (nome) {
      case '= Receita Líquida':
        return (this.valores['Receita Bruta de Serviços'] || 0) - (this.valores['(–) Deduções diretas'] || 0);
      case '= Lucro Bruto':
        return this.calcular('= Receita Líquida') - (this.valores['– Horas de profissionais alocados na produção'] || 0) - (this.valores['– Custo de matéria prima (GCP)'] || 0);
      case '= Resultado Operacional':
        return this.calcular('= Lucro Bruto') - (this.valores['– Despesas Administrativas'] || 0) - (this.valores['– Despesas Comerciais'] || 0);
      case 'Resultado Antes do IR/CSLL':
        return this.calcular('= Resultado Operacional');
      case '= Lucro Líquido do Exercício':
        return this.calcular('Resultado Antes do IR/CSLL') - (this.valores['– Imposto sobre Lucro'] || 0);
      default:
        return 0;
    }
  }

  salvar() {
    localStorage.setItem('dreValores', JSON.stringify(this.valores));
    alert('Dados salvos com sucesso!');
  }
}
