import { provideRouter, Router, type Routes } from '@angular/router'
import { RouterTestingHarness } from '@angular/router/testing'
import { TestBed } from '@angular/core/testing'
import { beforeEach, describe, expect, it } from 'vitest'
import { AdminComponent } from '../admin.component'
import { LoginComponent } from '../login.component'
import { SessionService } from '../session.service'
import { adminGuard } from '../admin.guard'

const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'admin', component: AdminComponent, canActivate: [adminGuard] },
]

describe('application routes', () => {
  const session = { role: () => 'PATIENT' }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes),
        { provide: SessionService, useValue: session },
      ],
    })
  })

  it('redirects a patient away from admin', async () => {
    const harness = await RouterTestingHarness.create()

    await harness.navigateByUrl('/admin')

    expect(TestBed.inject(Router).url).toBe('/login')
    expect(harness.routeNativeElement?.textContent).toContain('Sign in')
  })
})
