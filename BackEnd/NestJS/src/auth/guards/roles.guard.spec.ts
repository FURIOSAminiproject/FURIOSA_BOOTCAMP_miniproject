import { ForbiddenException, type ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RolesGuard } from './roles.guard';
import { Role } from '../roles';

const contextFor = (user: unknown, roles?: Role[]) => {
  const handler = () => undefined;
  class Target {}
  if (roles) Reflect.defineMetadata('roles', roles, handler);
  return {
    getHandler: () => handler,
    getClass: () => Target,
    switchToHttp: () => ({ getRequest: () => ({ user }) }),
  } as unknown as ExecutionContext;
};

describe('RolesGuard', () => {
  const guard = new RolesGuard(new Reflector());

  it('allows any request when no role is required', () => {
    expect(guard.canActivate(contextFor(undefined))).toBe(true);
  });

  it('allows a user whose role matches', () => {
    expect(guard.canActivate(contextFor({ role: Role.Admin }, [Role.Admin]))).toBe(true);
  });

  it.each([
    ['a normal user', { role: Role.User }],
    ['a differently cased role', { role: 'admin' }],
    ['a user without a role', {}],
    ['a missing user', undefined],
  ])('rejects %s with 403', (_label, user) => {
    expect(() => guard.canActivate(contextFor(user, [Role.Admin]))).toThrow(ForbiddenException);
  });
});
