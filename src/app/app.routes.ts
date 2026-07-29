import { Routes } from '@angular/router';
import { AuthPage } from './auth-page/auth-page';
import { App } from './app';
import { SmartStore } from './features/containers/smart-store/smart-store';

export const routes: Routes = [
  {
    path:'',
    component:SmartStore,
  },

  {
    path:"auth",
    component:AuthPage,
  }
];
