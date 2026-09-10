import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http'
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing'
import { TestBed } from '@angular/core/testing'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { authInterceptor } from '../auth.interceptor'
import { SESSION_TOKEN } from '../session.token'

describe('authInterceptor', () => {
  let client: HttpClient
  let http: HttpTestingController

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: SESSION_TOKEN, useValue: 'token-123' },
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
      ],
    })
    client = TestBed.inject(HttpClient)
    http = TestBed.inject(HttpTestingController)
  })

  afterEach(() => http.verify())

  it('adds a bearer token to API requests', () => {
    client.get('/api/session/me').subscribe()

    const request = http.expectOne('/api/session/me')
    expect(request.request.headers.get('Authorization')).toBe('Bearer token-123')
    request.flush({ id: 'user-1' })
  })

  it('does not send the token to an external origin', () => {
    client.get('https://images.example.test/photo.png').subscribe()

    const request = http.expectOne('https://images.example.test/photo.png')
    expect(request.request.headers.has('Authorization')).toBe(false)
    request.flush(new Blob())
  })
})
