# 140일차 요약

## 목표

앱 헤더의 키보드 포커스를 명확히 표시하고 시스템의 모션 감소 설정을 반영했습니다.

## 완료한 작업

- 탐색 링크와 언어 버튼에 공통 UI와 같은 키보드 포커스 윤곽선을 적용했습니다.
- 모션 감소 환경에서 헤더 컨트롤의 색상 전환을 비활성화했습니다.
- 기본 색상 전환, 탐색 및 언어 선택 동작, 번역 문구를 유지했습니다.
- 헤더 링크와 언어 버튼 네 개의 스타일 클래스를 테스트했습니다.

## 변경 파일

- `apps/web/src/app/layouts/AppShell.tsx`
- `apps/web/src/app/layouts/AppShell.test.tsx`

## 검증

- `pnpm -F web exec vitest run src/app/layouts/AppShell.test.tsx src/App.test.tsx --coverage.enabled=false`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-header-interaction-accessibility`

## 커밋

```text
fix: 헤더 키보드 포커스와 모션 감소 대응

- 탐색 링크와 언어 버튼에 키보드 포커스 윤곽선 적용
- 모션 감소 설정 시 헤더 색상 전환 비활성화
- 헤더 스타일 회귀 테스트와 140일차 작업 기록 추가
```
