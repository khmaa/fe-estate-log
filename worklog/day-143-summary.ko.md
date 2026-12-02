# 143일차 요약

## 목표

브라우저 탭에서 열려 있는 임장 기록을 이름으로 구분할 수 있도록 했습니다.

## 완료한 작업

- 조회한 기록명과 수정 후 저장된 기록명을 탭 제목에 반영했습니다.
- 로딩과 데이터 조회 실패 시 기존 번역 제목을 재사용했습니다.
- 상세 화면 직접 접근, 언어 전환, 이름 수정 및 기록 없음 상태를 앱 테스트로 검증했습니다.

## 변경 파일

- `apps/web/src/app/AppRoutes.tsx`
- `apps/web/src/app/components/RouteTitle.tsx`
- `apps/web/src/pages/VisitLogDetailPage.tsx`
- `apps/web/src/App.test.tsx`

## 검증

- `pnpm -F web exec vitest run src/App.test.tsx src/features/visit-logs/components/VisitLogDetailScreen.test.tsx --coverage.enabled=false`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-visit-log-detail-tab-title`

## 커밋

```text
fix: 상세 탭 제목에 임장 기록명 표시

- 기록 조회와 이름 수정 결과를 브라우저 탭 제목에 반영
- 로딩과 조회 실패 시 기존 번역 제목 사용
- 상세 탭 제목 회귀 테스트와 143일차 작업 기록 추가
```
