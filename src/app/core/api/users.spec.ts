import { describe, it, beforeEach, afterEach, expect } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';

import { UsersService } from './users.service';

describe('UsersService', () => {
  let service: UsersService;
  let httpMock: HttpTestingController;

  const mockUsers = [
    {
      id: 1,
      name: 'John Doe',
      username: 'johnd',
      email: 'john@example.com',
      phone: '123',
      website: 'example.com',
      company: { name: 'Acme' },
      address: { street: 'Main', suite: 'Apt 1', city: 'NY', zipcode: '10001' },
    },
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        UsersService,
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });

    service = TestBed.inject(UsersService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('getUsers should GET /users and return a list', () => {
    service.getUsers().subscribe((users) => {
      expect(users.length).toBe(1);
      expect(users[0].id).toBe(1);
      expect(users[0].name).toBe('John Doe');
    });

    const req = httpMock.expectOne('https://jsonplaceholder.typicode.com/users');
    expect(req.request.method).toBe('GET');

    req.flush(mockUsers);
  });

  it('getUserById should GET /users/:id and return one user', () => {
    service.getUserById(1).subscribe((user) => {
      expect(user.id).toBe(1);
      expect(user.name).toBe('John Doe');
      expect(user.company.name).toBe('Acme');
    });

    const req = httpMock.expectOne('https://jsonplaceholder.typicode.com/users/1');
    expect(req.request.method).toBe('GET');

    req.flush(mockUsers[0]);
  });

  it('getUsers should surface an error when request fails', () => {
  service.getUsers().subscribe({
    next: () => {
      throw new Error('Expected request to error');
    },
    error: (err) => {
      expect(err.status).toBe(500);
    },
  });

  const req = httpMock.expectOne('https://jsonplaceholder.typicode.com/users');
  req.flush({ message: 'fail' }, { status: 500, statusText: 'Server Error' });
  });
});