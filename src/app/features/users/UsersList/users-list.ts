import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BehaviorSubject, combineLatest, of } from 'rxjs';
import { catchError, map, startWith } from 'rxjs/operators';
import { UsersService } from '../../../core/api/users.service';
import { User } from '../../../core/api/users.model';

type Vm = { loading: boolean; error: string | null; users: User[] };

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './users-list.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UsersListComponent {
  private readonly usersService = inject(UsersService);
  private readonly qSubject = new BehaviorSubject<string>('');
  readonly q$ = this.qSubject.asObservable();

  private readonly state$ = this.usersService.getUsers().pipe(
    map((users) => ({ loading: false, error: null as string | null, users })),
    startWith({ loading: true, error: null as string | null, users: [] as User[] }),
    catchError(() =>
      of({ loading: false, error: 'Failed to load users.', users: [] as User[] })
    )
  );

  readonly vm$ = combineLatest([this.state$, this.q$]).pipe(
    map(([state, q]): Vm => {
      const query = q.trim().toLowerCase();
      const filtered =
        query.length === 0
          ? state.users
          : state.users.filter((u) =>
              [u.name, u.username, u.email, u.company?.name]
                .filter(Boolean)
                .some((x) => x.toLowerCase().includes(query))
            );

      return { ...state, users: filtered };
    })
  );

  setQuery(value: string) {
    this.qSubject.next(value);
  }
}