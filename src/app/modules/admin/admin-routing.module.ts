import { RouterModule, Routes } from "@angular/router";
import { Dashboard } from "./components/dashboard/dashboard";
import { CadastrarFinancas } from "./components/cadastrar-financas/cadastrar-financas";
import { ConsultarFinancas } from "./components/consultar-financas/consultar-financas";
import { NgModule } from "@angular/core";

export const routes: Routes = [
    {
        path: 'dashboard',
        component: Dashboard
    },
    {
        path: 'cadastrar-financas',
        component: CadastrarFinancas
    },
    {
        path: 'consultar-financas',
        component: ConsultarFinancas
    }
];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class AdminRoutingModule { }