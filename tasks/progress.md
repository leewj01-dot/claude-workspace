# 📒 작업 기록 (progress)

> **append-only** — 아래에 계속 추가만 합니다. 지우거나 고치지 않아요.
> 형식: 날짜 → 한 일 → 결과/메모

---

## 2026-11-18

**한 일**
1. CLAUDE.md 읽고 규칙 숙지
2. `tasks/` 폴더 생성 + `todo.md`, `progress.md` 작성
3. `SECURITY.md` 비상 매뉴얼 작성 (키 노출 시 대응 순서)
4. `README.md`에 폴더 구조 정리

**결과**
- 기본 작업 환경 구축 완료

**메모**
- `.env` 파일은 아직 없음 → 키가 필요할 때 만들기
- `~/.ssh/oracle-server.key` 는 아직 이 PC에 없음 (서버 연결할 때 준비)

## 2026-11-20
- 강남구 날씨/미세먼지 스크립트 docs/weather.js 작성 (Open-Meteo, API 키 불필요) -> docs/weather.txt 저장
- 작업 스케줄러 'GangnamWeather' 등록: 매일 09:00 실행, 꺼져 있었으면 켜질 때 실행. 스케줄러 경유 테스트 성공
- 삭제: Unregister-ScheduledTask -TaskName GangnamWeather -Confirm:$false
- weather.js를 누적(append) 저장으로 변경. 테스트용이라 작업 'GangnamWeather'는 2026-11-27 18:16 이후 자동 종료(트리거 만료, 만료 1일 뒤 작업 자동 삭제)
- 날씨 위치를 강남구 -> 부천시 옥길동(37.4681,126.8283)으로 변경. 디스코드 웹훅 연동은 .env 준비 대기 중
- weather.js에 디스코드 웹훅 전송 추가(.env에서 URL 읽음, 실패해도 파일 저장 유지). 테스트 전송 실행
- 디스코드 전송을 임베드(이모지+색 띠+항목 칸) 형식으로 변경, 테스트 전송

## 2026-11-27
- 포트폴리오 웹페이지 portfolio/index.html 작성 (docs/resume.pdf 기준: 김수민, 마케팅). 경력은 회사 2개 + 대외활동 1개
- PC(1280px)·모바일(375px) 화면 캡처로 확인 후 브라우저 실행. 로컬 파일이며 외부 게시 안 함
- GitHub CLI(gh) 2.106.0을 winget으로 설치, `gh --version` 확인. GitHub 로그인(`gh auth login`)은 아직 안 함
- GitHub 로그인 완료 확인 (`gh auth status`: 계정 leewj01-dot, HTTPS, 토큰은 keyring 저장)
- GitHub private 레포 `leewj01-dot/claude-workspace`에 업로드: 커밋 `Initial setup`(930cf3c), 파일 9개. 이미 있던 레포라 기존 `Initial commit` 위에 추가(강제 업로드 안 함)
- `.gitignore`로 `.env`, 복구 코드, 이력서, CSV, 백업 파일 제외. 기존 `.gitignore`·`README.md`는 `.bak`으로 백업
- 브랜치 `feature/dark-mode`에서 `portfolio/index.html`을 다크모드(색상만 변경)로 수정. PC 1280px·모바일 375px 캡처로 확인
- `feature/dark-mode`(5f88556)를 `main`에 머지(df5ef6e)하고 GitHub에 push. 로컬·원격 커밋 일치 확인
- 브랜치 `feature/theme-toggle`에서 포트폴리오에 화이트/다크 전환 버튼 추가(처음 화면 다크, 선택 기억). 버튼 클릭·새로고침 검사와 PC·모바일 캡처 확인
- `feature/theme-toggle`(93d6653)을 `main`에 머지(67b5ddb)하고 GitHub에 push. 로컬·원격 커밋 일치 확인

## 2026-11-30
- 포트폴리오 배포 준비: `.github/workflows/deploy-pages.yml` 추가 (`portfolio/`만 게시, Actions 탭에서 수동 실행). 커밋·push·Pages 설정은 안 함 (사용자가 직접 배포)
- YAML 문법 검사와 실제 배포 실행은 확인하지 않음
- 확인 필요: 레포 `claude-workspace`가 PUBLIC 상태 (11-27 기록은 private)
- 사용자 요청으로 배포 설정과 작업 기록을 커밋해 `main`에 push. Pages 설정과 배포 실행은 사용자가 직접 진행
