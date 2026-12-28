# 165일차 요약

## 목표

임장 목록에서 고정 필터를 켜거나 끈 뒤 브라우저의 뒤로 가기와 앞으로 가기로 필터 상태와 페이지를 함께 복원할 수 있게 했습니다.

## 완료한 작업

- 고정 필터 상태가 바뀌면 첫 페이지로 이동하며 브라우저 기록을 추가합니다. 이미 선택한 고정 버튼을 다시 눌러도 기록이 중복되지 않습니다.
- 2페이지에서 고정 버튼을 두 번 누른 뒤 뒤로 가기와 앞으로 가기로 목록, 버튼 상태와 URL이 복원되는지 확인했습니다.
- 상세 필터에서 스위치를 끈 뒤 뒤로 가면 고정된 기록만 다시 표시되는지 확인했습니다. 화면 문구와 번역은 변경하지 않았습니다.

## 변경 파일

- `apps/web/src/App.test.tsx`
- `apps/web/src/features/visit-logs/hooks/useVisitLogFilters.ts`

## 검증

- `pnpm -F web test:run src/features/visit-logs/hooks/useVisitLogFilters.test.tsx src/pages/VisitLogsPage.test.tsx`
- `pnpm -F web test:run src/App.test.tsx`
- `pnpm run format:check`
- `pnpm run lint`
- `pnpm run test:all`
- `pnpm run build:web`
- `git diff --check`
- `pnpm exec commitlint`

## 브랜치

`fix/web-visit-log-pinned-history`

## 커밋

```text
fix: 임장 목록 고정 필터 변경을 브라우저 기록에 저장

- 고정 필터 상태가 바뀔 때만 브라우저 기록 추가
- 필터 적용과 해제 후 목록, 페이지 번호와 URL 복원 검증
- 165일차 한영 작업 일지 추가
```
