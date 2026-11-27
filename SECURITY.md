# 🚨 SECURITY.md — 키 노출 비상 매뉴얼

> 키(API 키, 비밀번호, SSH 키)가 **밖으로 새어 나간 것 같을 때** 이 순서대로 따라 하세요.
> 핵심은 하나: **"의심되면 일단 폐기"**. 키는 다시 발급하면 되지만, 도용 피해는 되돌리기 어렵습니다.

---

## 0. 이럴 때 "노출"을 의심하세요

- 키를 GitHub, 블로그, 카톡, 메일, 스크린샷 등에 **실수로 올렸을 때**
- `.env` 파일을 다른 사람에게 보냈거나 공유 폴더(OneDrive 공유 등)에 올렸을 때
- 내가 쓴 적 없는 **사용량·요금**이 찍혔을 때
- 서버에 **모르는 로그인 기록**이 있을 때

> 💡 이 폴더는 OneDrive 안에 있어요. OneDrive **공유 링크**를 만들 땐 `.env`가 포함되지 않았는지 꼭 확인하세요.

---

## 1. 즉시 할 일 (5분 안에)

| 순서 | 할 일 | 설명 |
|---|---|---|
| ① | **어떤 키인지 확인** | OpenRouter? Oracle? WordPress? (아래 2번 표 참고) |
| ② | **즉시 폐기(Revoke)** | 해당 서비스 사이트에서 키를 삭제/비활성화 |
| ③ | **새 키 재발급** | 새 키를 만든다 |
| ④ | **환경변수 교체** | `~/claude-workspace/.env` 의 값을 새 키로 바꾼다 |
| ⑤ | **사용 이력 확인** | 내가 안 쓴 사용 기록이 있는지 본다 |
| ⑥ | **기록 남기기** | `tasks/progress.md` 에 날짜·내용 기록 |

---

## 2. 서비스별 대응 방법

### 🔑 OpenRouter (AI API 키, `sk-or-v1-***`)

1. **폐기**: https://openrouter.ai/keys 접속 → 해당 키 **Delete**
2. **재발급**: 같은 화면에서 **Create Key** → 새 키 복사
3. **교체**: `.env` 파일의 `OPENROUTER_API_KEY=` 값 변경
4. **이력 확인**: https://openrouter.ai/activity 에서 사용량·요금 확인
5. 이상한 결제가 있으면 → OpenRouter 고객지원에 문의, 크레딧 한도(Limit) 설정 권장

### 🖥️ Oracle 서버 (SSH 키, `~/.ssh/oracle-server.key`)

SSH 키 = 서버에 들어가는 **열쇠**입니다. 새면 누군가 서버에 들어올 수 있어요.

1. **새 키 만들기** (내 PC에서):
   ```bash
   ssh-keygen -t ed25519 -f ~/.ssh/oracle-server-new.key
   ```
2. **새 공개키를 서버에 등록**: 서버 접속 후 `~/.ssh/authorized_keys` 에 새 `.pub` 내용 추가
3. **새 키로 접속되는지 먼저 확인** ← 중요! 확인 전에 옛 키 지우면 서버에 못 들어갑니다
4. **옛 공개키 삭제**: `authorized_keys` 에서 옛 키 줄 삭제
5. **이력 확인** (서버에서):
   ```bash
   last -20                      # 최근 로그인 기록
   sudo grep "Accepted" /var/log/auth.log | tail -20   # SSH 접속 성공 기록
   ```
6. Oracle Cloud 콘솔(https://cloud.oracle.com)에서 **API 키**도 썼다면 → 사용자 설정 → API Keys 에서 삭제·재발급

### 🌐 WordPress (관리자 비밀번호 / 애플리케이션 비밀번호)

1. **폐기**: WordPress 관리자 → **사용자 → 프로필** → "애플리케이션 비밀번호"에서 해당 항목 **취소(Revoke)**
2. **비밀번호 변경**: 같은 화면에서 새 비밀번호 설정
3. **교체**: `.env` 의 `WP_APP_PASSWORD=` (또는 해당 변수) 값 변경
4. **이력 확인**:
   - **사용자** 목록에 모르는 관리자 계정이 생겼는지
   - **글/페이지**에 모르는 글이 올라왔는지
   - 보안 플러그인(Wordfence 등)이 있다면 로그인 기록 확인

---

## 3. Claude Code에게 요청하는 법

```
키 노출 의심돼. SECURITY.md 순서대로 안내해줘.
```

Claude는 아래 규칙을 지킵니다 (CLAUDE.md 보안 규칙):
- 키는 **항상 마스킹** (`sk-or-v1-***`) 해서만 보여줌
- `.env`, `*.key`, `*.pem`, `id_rsa`, `credentials` 파일은 **절대 git add 안 함**
- 코드에 키를 직접 쓰지 않고 **환경변수만** 사용

---

## 4. 예방 체크리스트

- [ ] `.env` 파일은 절대 공유·업로드하지 않는다
- [ ] Git을 쓴다면 `.gitignore` 에 `.env`, `*.key`, `*.pem` 추가
- [ ] 스크린샷 찍을 때 키가 화면에 없는지 확인
- [ ] API 서비스에 **사용 한도(Limit)** 설정해두기
- [ ] 3~6개월마다 키 정기 교체

---

## 📞 연락처 / 링크 모음

| 서비스 | 키 관리 페이지 |
|---|---|
| OpenRouter | https://openrouter.ai/keys |
| Oracle Cloud | https://cloud.oracle.com |
| WordPress | (내 사이트 주소)/wp-admin/profile.php |
