import { Routes } from '@angular/router';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { HomeComponent } from './components/home/home.component';
import { IndexComponent } from './components/index/index.component';
import { BarriosComponent } from './components/barrios/barrios.component';

export const routes: Routes = [
    {path: '', component: WelcomeComponent},
    {
        path: 'home',
        component: HomeComponent,
        children: [
            { path: '', redirectTo: 'index', pathMatch: 'full' },
            { path: 'index', component: IndexComponent },
            { path: 'barrios', component: BarriosComponent },
        ]
    },
];
