# 160일차 요약

## 목표

임장 목록 화면과 모의 API가 URL 필터를 같은 규칙으로 해석하도록 했습니다.

## 완료한 작업

- 모의 API의 별도 필터 파서를 제거하고 목록의 URL 파서를 재사용했습니다.
- 잘못된 페이지는 첫 페이지로 처리하고, 결과 범위를 넘는 정상 페이지는 기존처럼 마지막 페이지로 제한했습니다.
- 모의 API의 응답 페이지와 반환 기록을 검증했습니다. 번역 변경은 없습니다.

## 변경 파일

- `apps/web/src/features/visit-logs/mocks/handlers.ts`
- `apps/web/src/features/visit-logs/mocks/handlers.test.ts`

## 검증

- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run test:all`
- `pnpm run build:web`
- `pnpm run build:web:demo`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-mock-visit-log-filter-parsing`

## 커밋

```text
fix: 임장 목록 모의 API의 URL 필터 처리 통일

- 모의 API에서 목록 화면의 URL 필터 파서 재사용
- 잘못된 페이지와 결과 범위를 넘는 정상 페이지 검증
- 160일차 한영 작업 기록 추가
```
