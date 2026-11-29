-- users.role: 인가(권한) 검사에 쓰는 사용자 역할. 값은 src/auth/roles.ts의 Role과 같다.
-- 운영 DB에는 이미 있으므로 IF NOT EXISTS로 새 DB에서만 추가된다.
ALTER TABLE users ADD COLUMN IF NOT EXISTS role varchar(20) NOT NULL DEFAULT 'user';

-- 관리자 지정 예시 (이메일을 바꿔서 실행):
-- UPDATE users SET role = 'Admin' WHERE email = 'admin@example.com';
