import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        //Criar uma 'área / dominio' dentro do projeto
        path: 'login',
        loadChildren: () => import('./modules/login/login.module')
            .then(m => m.LoginModule)
    },
    {
        //Criar uma 'área / dominio' dentro do projeto
        path: 'admin',
        loadChildren: () => import('./modules/admin/admin.module')
            .then(m => m.AdminModule)
    },
    {

        //Mapeando a rota / página inicial do projeto
        path: '', pathMatch: 'full',
        redirectTo: 'login/autenticar'
    }
];
