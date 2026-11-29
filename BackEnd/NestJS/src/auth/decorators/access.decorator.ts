import { applyDecorators, UseGuards } from '@nestjs/common';
import { SessionAuthGuard } from '../guards/session-auth.guard';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from './roles.decorator';
import { Role } from '../roles';

/**
 * 로그인한 사용자만 허용한다. 쿠키가 없거나 세션이 유효하지 않으면 401.
 * 사용하는 모듈은 AuthModule을 import해야 한다.
 */
export const LoginRequired = () => UseGuards(SessionAuthGuard);

/**
 * 관리자만 허용한다. 비로그인 401, 일반 회원 403.
 * SessionAuthGuard가 request.user를 채운 뒤 RolesGuard가 role을 확인하므로 순서를 바꾸지 않는다.
 */
export const AdminOnly = () =>
  applyDecorators(UseGuards(SessionAuthGuard, RolesGuard), Roles(Role.Admin));
