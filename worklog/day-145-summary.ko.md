# 145일차 요약

## 목표

임장 기록 상세 화면의 로딩 문구를 busy 본문과 별도로 보조기술에 제공했습니다.

## 완료한 작업

- 기존 로딩 문구를 busy 본문 바깥의 시각적으로 숨긴 `status`에 텍스트로 제공했습니다.
- 본문의 `aria-busy`, 기존 한영 번역, 스켈레톤 배치를 유지했습니다.
- 상태 문구가 busy 영역 밖에 있고 정상 상세 화면에는 표시되지 않는지 검증했습니다.

## 변경 파일

- `apps/web/src/features/visit-logs/components/VisitLogDetailSkeleton.tsx`
- `apps/web/src/features/visit-logs/components/VisitLogDetailScreen.test.tsx`

## 검증

- `pnpm -F web exec vitest run src/features/visit-logs/components/VisitLogDetailScreen.test.tsx src/App.test.tsx --coverage.enabled=false`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-detail-loading-announcement`

## 커밋

```text
fix: 임장 상세 로딩 상태 메시지 개선

- 로딩 문구를 busy 본문 바깥의 상태 메시지로 제공
- 기존 스켈레톤 배치와 한영 번역 유지
- 상세 화면 회귀 테스트와 145일차 작업 기록 추가
```
