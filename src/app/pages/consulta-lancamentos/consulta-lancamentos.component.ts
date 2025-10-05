import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-consulta-lancamentos',
  templateUrl: './consulta-lancamentos.component.html',
  styleUrls: ['./consulta-lancamentos.component.css']
})
export class ConsultaLancamentosComponent implements OnInit {
  campos = [
    { nome: 'Receita Bruta de Serviços' },
    { nome: '(–) Deduções diretas' },
    { nome: '= Receita Líquida' },
    { nome: 'Custos Diretos dos Projetos' },
    { nome: '– Horas de profissionais alocados na produção' },
    { nome: '– Custo de matéria prima (GCP)' },
    { nome: '= Lucro Bruto' },
    { nome: 'Despesas Operacionais' },
    { nome: '– Despesas Administrativas' },
    { nome: '– Despesas Comerciais' },
    { nome: '= Resultado Operacional' },
    { nome: 'Resultado Antes do IR/CSLL' },
    { nome: '– Imposto sobre Lucro' },
    { nome: '= Lucro Líquido do Exercício' }
  ];

  valores: { [key: string]: number } = {};

  ngOnInit() {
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
        return this.valores[nome] || 0;
    }
  }

  imprimir() {
    window.print();
  }
}