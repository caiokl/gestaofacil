import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InclusaoLancamentoComponent } from './inclusao-lancamento.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

const routing: Routes = [
  { path: '', component: InclusaoLancamentoComponent },
]

@NgModule({
  declarations: [
    InclusaoLancamentoComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    RouterModule.forChild(routing)
  ]
})

export class InclusaoLancamentoModule { }