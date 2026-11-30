import { NgModule } from "@angular/core";
import { Autenticar } from "./components/autenticar/autenticar";
import { LoginRoutingModule } from "./login-routing.module";
import { FormsModule } from "@angular/forms";
import { CommonModule } from "@angular/common";

@NgModule({
    declarations: [
        //Definir os componentes deste módulo
        Autenticar
    ],
    imports: [
        //Importar as configurações do módulo
        LoginRoutingModule,
        FormsModule,
        CommonModule
    ]
})
export class LoginModule { }