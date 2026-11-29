/**
 * 사용자 역할 값의 단일 정의. DB users.role 컬럼에 저장되는 문자열과 같다.
 * 대소문자가 다르면 권한 검사가 실패하므로 문자열을 직접 쓰지 말고 이 상수를 쓴다.
 */
export const Role = {
  Admin: 'Admin',
  User: 'user',
} as const;

export type Role = (typeof Role)[keyof typeof Role];
