# 🗂️ claude-workspace

와이즈AI의 Claude Code 작업 공간입니다.

---

## 📁 폴더 구조

```
claude-workspace/
├── claude.md          ← Claude Code 지침서 (규칙·소통 방식)
├── README.md          ← 지금 보고 있는 파일 (폴더 안내)
├── SECURITY.md        ← 🚨 키 노출 비상 매뉴얼
├── .gitignore         ← GitHub에 올리지 않을 파일 목록
├── docs/
│   ├── weather.js     ← 🌤️ 날씨·미세먼지 조회 + 디스코드 전송 스크립트
│   └── weather.txt    ← 날씨 조회 결과 기록
├── portfolio/
│   └── index.html     ← 🎨 포트폴리오 웹페이지
└── tasks/
    ├── todo.md        ← ✅ 할 일 체크리스트
    └── progress.md    ← 📒 한 일 기록 (추가만, 삭제 금지)
```

---

## 📄 파일별 역할

| 파일 | 한 줄 설명 | 언제 보나요? |
|---|---|---|
| `claude.md` | Claude가 지켜야 할 규칙 | Claude가 작업 시작할 때 자동으로 읽음 |
| `SECURITY.md` | 키가 새었을 때 대응 순서 | **비상시** |
| `docs/weather.js` | 날씨 조회 스크립트 | 날씨 기능을 바꿀 때 |
| `docs/weather.txt` | 날씨 조회 결과 | 지난 기록을 볼 때 |
| `portfolio/index.html` | 포트폴리오 페이지 | 브라우저로 열어서 확인 |
| `tasks/todo.md` | 할 일 목록 | 작업 **시작** 할 때 |
| `tasks/progress.md` | 한 일 요약 | 작업 **끝날** 때 |

---

## 🙈 GitHub에 없는 파일

아래 파일은 `.gitignore`로 제외되며 내 PC에만 둡니다.

| 종류 | 예시 |
|---|---|
| 비밀 키·계정 정보 | `.env`, `*.key`, `*.pem`, `id_rsa`, `credentials` |
| 개인정보·데이터 | 이력서 파일, `*.csv` |
| 백업·임시 파일 | `*.bak`, `*.log` |

`docs/weather.js`의 디스코드 전송 기능은 `.env` 파일이 필요합니다. 다른 PC에서는 직접 만들어야 합니다.

> 폴더 밖 관련 파일
> - `~/.ssh/oracle-server.key` — 오라클 서버 접속 열쇠 (SSH 별칭: `oracle-server`)

---

## 🔄 하루 작업 흐름

```
1. 시작  → tasks/todo.md 확인
2. 작업  → 큰 일은 계획 먼저 → OK 받고 실행 → 한 단계씩 확인
3. 종료  → tasks/progress.md 에 한 일 기록
```

---

## 🔒 꼭 기억할 것

- `.env`, `*.key`, `*.pem` 파일은 **절대 공유·업로드 금지**
- 키가 샌 것 같으면 → `SECURITY.md` 열고 순서대로
- 이 폴더는 **OneDrive**에 동기화돼요. 공유 링크 만들 때 `.env` 포함 여부 꼭 확인!
