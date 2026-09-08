import { InjectionToken } from '@angular/core';

/** Replace these providers with adapters around your real auth/flag stores. */
export interface AuthorizationContext {
  isAuthenticated(): boolean;
  hasRole(role: string): boolean;
  hasPermission(permission: string): boolean;
}

export interface FeatureFlagContext {
  isEnabled(flag: string): boolean;
}

export const AUTHORIZATION_CONTEXT = new InjectionToken<AuthorizationContext>(
  'AUTHORIZATION_CONTEXT',
  { factory: () => ({ isAuthenticated: () => false, hasRole: () => false, hasPermission: () => false }) },
);

export const FEATURE_FLAG_CONTEXT = new InjectionToken<FeatureFlagContext>(
  'FEATURE_FLAG_CONTEXT',
  { factory: () => ({ isEnabled: () => false }) },
);
