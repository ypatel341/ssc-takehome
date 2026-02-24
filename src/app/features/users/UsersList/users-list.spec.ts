import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { provideRouter, ActivatedRoute } from '@angular/router';

import { UsersListComponent } from './users-list';
import { UsersService } from '../../../core/api/users.service';

describe('UsersListComponent', () => {
  let fixture: ComponentFixture<UsersListComponent>;
  let mockUsersService: Partial<UsersService>;

  // TODO: This mock data is used also in user-detail.spec.ts, export to reusable file
  const mockUsers = [
    {
      id: 1,
      name: 'John Doe',
      username: 'johnd',
      email: 'john@example.com',
      phone: '123',
      website: 'example.com',
      company: { name: 'Acme' },
      address: {
        street: 'Main',
        suite: 'Apt 1',
        city: 'NY',
        zipcode: '10001',
      },
    },
  ];

  beforeEach(async () => {
    mockUsersService = {
      getUsers: vi.fn().mockReturnValue(of(mockUsers)),
    };

    await TestBed.configureTestingModule({
      imports: [UsersListComponent],
      providers: [
        provideRouter([]),
        { provide: ActivatedRoute, useValue: { paramMap: of({ get: () => null }) } },
        { provide: UsersService, useValue: mockUsersService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(UsersListComponent);
    fixture.detectChanges();
  });

  it('should render users from service', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('John Doe');
    expect(mockUsersService.getUsers).toHaveBeenCalled();
  });

  it('should filter users based on search query', () => {
    const component = fixture.componentInstance;

    component.setQuery('john');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('John Doe');

    component.setQuery('does-not-exist');
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).textContent).not.toContain('John Doe');
  });
});