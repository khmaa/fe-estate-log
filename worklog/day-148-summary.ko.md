# 148일차 요약

## 목표

보조기술에서 임장 기록 카드를 제목으로 구분할 수 있게 했습니다.

## 완료한 작업

- 각 카드를 `article`로 노출하고 보이는 카드 제목을 접근성 이름으로 연결했습니다.
- 카드 스타일, 기존 번역, 목록 항목 구조를 유지했습니다.
- 카드 이름과 제목 연결을 확인하고 앱 테스트에서 이름으로 카드를 찾아 상세 이동을 검증했습니다.

## 변경 파일

- `apps/web/src/features/visit-logs/components/VisitLogCard.tsx`
- `apps/web/src/features/visit-logs/components/VisitLogCard.test.tsx`
- `apps/web/src/App.test.tsx`

## 검증

- `pnpm -F web exec vitest run src/features/visit-logs/components/VisitLogCard.test.tsx src/features/visit-logs/components/VisitLogList.test.tsx src/App.test.tsx --coverage.enabled=false`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-named-visit-log-cards`

## 커밋

```text
fix: 임장 기록 카드에 접근성 이름 연결

- 카드 제목을 기록 영역의 접근성 이름으로 연결
- 이름 있는 카드 기준으로 상세 이동 회귀 테스트 보강
- 148일차 한영 작업 기록 추가
```
