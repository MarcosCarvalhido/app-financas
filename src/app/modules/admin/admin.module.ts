import { NgModule } from "@angular/core";
import { Dashboard } from "./components/dashboard/dashboard";
import { CadastrarFinancas } from "./components/cadastrar-financas/cadastrar-financas";
import { ConsultarFinancas } from "./components/consultar-financas/consultar-financas";
import { AdminRoutingModule } from "./admin-routing.module";

@NgModule({
    declarations: [
        //Componentes que fazem parte deste módulo
        Dashboard,
        CadastrarFinancas,
        ConsultarFinancas
    ],
    imports: [
        //Bibliotecas e configurações do módulo
        AdminRoutingModule
    ]
})
export class AdminModule { }