import { RouterModule, Routes } from "@angular/router";
import { Autenticar } from "./components/autenticar/autenticar";
import { NgModule } from "@angular/core";

export const routes : Routes = [
    {
        path: 'autenticar',
        component: Autenticar
    }
]

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class LoginRoutingModule{}