import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { UserDetailComponent } from './user-detail';
import { UsersService } from '../../../core/api/users.service';

describe('UserDetailComponent', () => {
  let fixture: ComponentFixture<UserDetailComponent>;
  let mockUsersService: Partial<UsersService>;

  beforeEach(async () => {
    mockUsersService = {
      // Mocking data for the user with id 1
      // TODO: I would like to export these mock data to a separate file and reuse it across tests
      getUserById: vi.fn().mockReturnValue(
        of({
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
            zipcode: '10001'
          }
        })
      )
    };

    await TestBed.configureTestingModule({
      imports: [UserDetailComponent],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of({
              get: () => '1'
            })
          }
        },
        { provide: UsersService, useValue: mockUsersService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(UserDetailComponent);
    fixture.detectChanges();
  });

  it('should load user from route param', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('John Doe');
    expect(mockUsersService.getUserById).toHaveBeenCalledWith(1);
  });
});