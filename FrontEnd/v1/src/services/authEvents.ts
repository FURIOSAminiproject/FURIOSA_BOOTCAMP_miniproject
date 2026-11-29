/**
 * 화면 어디서든 "로그인이 필요하다"를 App에 알리는 이벤트.
 * API가 401을 주면 requestLogin()을 부르고, App이 로그인 창을 연다.
 * 프론트의 권한 체크는 화면 안내(UX)일 뿐이고, 실제 권한 검사는 백엔드 가드가 한다.
 */
const AUTH_REQUIRED_EVENT = 'auth:required';

export const LOGIN_REQUIRED_MESSAGE = 'AI 채팅은 로그인 후 사용할 수 있어요.';
export const FORBIDDEN_MESSAGE = '이 기능을 사용할 권한이 없습니다.';

export function requestLogin(message: string = LOGIN_REQUIRED_MESSAGE): void {
  window.dispatchEvent(new CustomEvent<string>(AUTH_REQUIRED_EVENT, { detail: message }));
}

export function onLoginRequested(handler: (message: string) => void): () => void {
  const listener = (event: Event) => handler((event as CustomEvent<string>).detail);
  window.addEventListener(AUTH_REQUIRED_EVENT, listener);
  return () => window.removeEventListener(AUTH_REQUIRED_EVENT, listener);
}
