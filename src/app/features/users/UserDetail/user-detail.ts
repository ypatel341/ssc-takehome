import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { catchError, map, startWith, switchMap } from 'rxjs/operators';
import { UsersService } from '../../../core/api/users.service';
import { User } from '../../../core/api/users.model';

type Vm = { loading: boolean; error: string | null; user: User | null };

@Component({
  selector: 'app-user-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-detail.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class UserDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly usersService = inject(UsersService);

  readonly vm$: Observable<Vm> = this.route.paramMap.pipe(
    map((pm) => Number(pm.get('id'))),
    switchMap((id) =>
      this.usersService.getUserById(id).pipe(
        map((user) => ({ loading: false, error: null, user })),
        startWith({ loading: true, error: null, user: null }),
        catchError(() => of({ loading: false, error: 'Failed to load user.', user: null }))
      )
    )
  );

  back() {
    this.router.navigate(['/users']);
  }
}