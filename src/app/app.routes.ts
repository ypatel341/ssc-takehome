import { Routes } from '@angular/router';
import { UsersListComponent } from './features/users/UsersList/users-list';
import { UserDetailComponent } from './features/users/UserDetail/user-detail';

export const routes: Routes = [
  { path: '', redirectTo: 'users', pathMatch: 'full' },
  { path: 'users', component: UsersListComponent },
  { path: 'users/:id', component: UserDetailComponent },
  { path: '**', redirectTo: 'users' },
];