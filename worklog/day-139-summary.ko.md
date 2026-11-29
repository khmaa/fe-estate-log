# 139일차 요약

## 목표

헤더의 언어 선택 상태를 색상뿐 아니라 보조기술에서도 확인할 수 있도록 개선했습니다.

## 완료한 작업

- 영어와 한국어 버튼을 기존 번역 레이블로 이름 붙인 그룹으로 묶었습니다.
- 현재 언어를 기준으로 각 버튼의 시각적 상태와 `aria-pressed`를 동기화했습니다.
- 기본 상태와 영어 → 한국어 → 영어 전환을 테스트했습니다.
- 기존 번역 리소스와 버튼 동작을 유지했습니다.

## 변경 파일

- `apps/web/src/app/layouts/AppShell.tsx`
- `apps/web/src/app/layouts/AppShell.test.tsx`
- `apps/web/src/App.test.tsx`

## 검증

- `pnpm -F web exec vitest run src/app/layouts/AppShell.test.tsx src/App.test.tsx --coverage.enabled=false`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-language-selector-state`

## 커밋

```text
fix: 언어 선택 버튼의 활성 상태 노출

- 언어 선택 버튼을 이름 있는 그룹으로 묶음
- 시각적 활성 상태와 aria-pressed를 같은 언어 값에 연결
- 언어 전환 회귀 테스트와 139일차 작업 기록 추가
```
