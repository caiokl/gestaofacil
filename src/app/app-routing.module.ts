import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { 
    path : '', redirectTo: '/', pathMatch: 'full' 
  },
  {
    path: 'inclusao',
    loadChildren: () => import('./pages/inclusao-lancamento/inclusao-lancamento.module')
      .then(m => m.InclusaoLancamentoModule)
  },
    {
    path: 'consulta',
    loadChildren: () => import('./pages/consulta-lancamentos/consulta-lancamentos.module')
      .then(m => m.ConsultaLancamentsModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
