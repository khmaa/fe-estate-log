# 146일차 요약

## 목표

임장 기록 목록의 로딩 문구를 보조기술에 상태 메시지로 제공했습니다.

## 완료한 작업

- 기존 로딩 문구를 시각적으로 숨긴 `status`의 텍스트로 제공했습니다.
- 장식용 스켈레톤 카드를 보조기술에서 숨기고 배치와 한영 번역을 유지했습니다.
- 로딩 중에는 상태 문구가 있고 결과 화면에는 남지 않는지 검증했습니다.

## 변경 파일

- `apps/web/src/features/visit-logs/components/VisitLogListSkeleton.tsx`
- `apps/web/src/features/visit-logs/components/VisitLogList.test.tsx`

## 검증

- `pnpm -F web exec vitest run src/features/visit-logs/components/VisitLogList.test.tsx src/App.test.tsx --coverage.enabled=false`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-list-loading-message`

## 커밋

```text
fix: 임장 목록 로딩 상태 메시지 개선

- 목록 로딩 문구를 상태 영역의 텍스트로 제공
- 장식용 스켈레톤과 기존 한영 번역 유지
- 목록 회귀 테스트와 146일차 작업 기록 추가
```
