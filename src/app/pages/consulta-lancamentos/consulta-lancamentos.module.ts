import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConsultaLancamentosComponent } from './consulta-lancamentos.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

const routing: Routes = [
  { path: '', component: ConsultaLancamentosComponent },
]

@NgModule({
  declarations: [
    ConsultaLancamentosComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routing)
  ]
})

export class ConsultaLancamentsModule { }