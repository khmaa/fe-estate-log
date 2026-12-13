# 153일차 요약

## 목표

오류 화면에서 키보드로 복귀 링크를 찾기 쉽게 하고 모션 감소 설정을 반영했습니다.

## 완료한 작업

- 404와 라우트 오류의 두 복귀 링크에 키보드 포커스 윤곽선을 적용했습니다.
- 모션 감소 설정에서는 색상 전환을 비활성화했습니다.
- 기존 링크 목적지와 번역을 유지하고 스타일 클래스 적용을 테스트했습니다.

## 변경 파일

- `apps/web/src/App.test.tsx`
- `apps/web/src/pages/NotFoundPage.tsx`
- `apps/web/src/pages/RouteErrorPage.test.tsx`
- `apps/web/src/pages/RouteErrorPage.tsx`

## 검증

- `pnpm -F web exec vitest run src/App.test.tsx src/pages/RouteErrorPage.test.tsx --coverage.enabled=false`
- `pnpm run lint`
- `pnpm run build:web`
- `pnpm run format:check`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-error-recovery-link-accessibility`

## 커밋

```text
fix: 오류 화면 복귀 링크의 키보드 접근성 개선

- 404와 라우트 오류 링크에 포커스 윤곽선 적용
- 모션 감소 설정 시 링크 색상 전환 비활성화
- 회귀 테스트와 153일차 한영 작업 기록 추가
```
