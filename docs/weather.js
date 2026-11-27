// 부천시 옥길동 날씨 + 미세먼지 → weather.txt (API 키 불필요, Open-Meteo 사용)
const fs = require('fs');
const path = require('path');

const PLACE = '부천시 옥길동';
const LAT = 37.4681, LON = 126.8283; // 옥길동 (OpenStreetMap 기준)
const OUT = path.join(__dirname, 'weather.txt');

// .env에서 DISCORD_WEBHOOK_URL 읽기 (스케줄러 실행 시에도 동작, 키를 코드에 쓰지 않음)
function loadEnv() {
  try {
    const t = fs.readFileSync(path.join(__dirname, '..', '.env'), 'utf8');
    for (const line of t.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
      if (m && !(m[1] in process.env)) process.env[m[1]] = m[2];
    }
  } catch { /* .env 없으면 디스코드 전송만 건너뜀 */ }
}
loadEnv();

const WMO = {
  0: '맑음', 1: '대체로 맑음', 2: '구름 조금', 3: '흐림', 45: '안개', 48: '서리 안개',
  51: '약한 이슬비', 53: '이슬비', 55: '강한 이슬비', 61: '약한 비', 63: '비', 65: '강한 비',
  71: '약한 눈', 73: '눈', 75: '강한 눈', 80: '소나기', 81: '강한 소나기', 82: '매우 강한 소나기',
  95: '뇌우', 96: '우박 동반 뇌우', 99: '강한 우박 동반 뇌우',
};
// 한국 환경부 기준 등급
const grade = (v, [a, b, c]) => v == null ? '정보 없음' : v <= a ? '좋음' : v <= b ? '보통' : v <= c ? '나쁨' : '매우 나쁨';

async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

(async () => {
  const w = await getJson(`https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}` +
    `&current=temperature_2m,apparent_temperature,relative_humidity_2m,precipitation,weather_code,wind_speed_10m` +
    `&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FSeoul&forecast_days=1`);
  const a = await getJson(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${LAT}&longitude=${LON}` +
    `&current=pm10,pm2_5&timezone=Asia%2FSeoul`);

  const c = w.current, d = w.daily, p = a.current;
  const text = [
    `[${PLACE} 날씨] 조회 시각: ${new Date().toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })}`,
    `날씨: ${WMO[c.weather_code] ?? c.weather_code}`,
    `기온: ${c.temperature_2m}°C (체감 ${c.apparent_temperature}°C)`,
    `오늘 최저/최고: ${d.temperature_2m_min[0]}°C / ${d.temperature_2m_max[0]}°C`,
    `강수확률: ${d.precipitation_probability_max[0]}%  (현재 강수량 ${c.precipitation}mm)`,
    `습도: ${c.relative_humidity_2m}%  풍속: ${c.wind_speed_10m}km/h`,
    `미세먼지(PM10): ${p.pm10} ㎍/㎥ - ${grade(p.pm10, [30, 80, 150])}`,
    `초미세먼지(PM2.5): ${p.pm2_5} ㎍/㎥ - ${grade(p.pm2_5, [15, 35, 75])}`,
    `※ 미세먼지는 대기질 모델 추정치로, 에어코리아 실측값과 다를 수 있습니다.`,
    '',
  ].join('\n');

  fs.appendFileSync(OUT, text + '='.repeat(50) + '\n', 'utf8'); // 매일 누적
  console.log(text);

  // 디스코드 카드(임베드) 구성
  const code = c.weather_code;
  const icon = code === 0 ? '☀️' : code <= 2 ? '🌤️' : code === 3 ? '☁️' : code <= 48 ? '🌫️'
    : code <= 55 ? '🌦️' : code <= 65 ? '🌧️' : code <= 77 ? '❄️' : code <= 82 ? '🌦️' : '⛈️';
  const color = code === 0 ? 0xF7B731 : code <= 2 ? 0xFDCB6E : code === 3 ? 0x95A5A6 : code <= 48 ? 0xB2BEC3
    : code <= 82 && !(code >= 71 && code <= 77) ? 0x3498DB : code <= 77 ? 0xDFE6E9 : 0x6C5CE7;
  const dot = { '좋음': '🟢', '보통': '🟡', '나쁨': '🟠', '매우 나쁨': '🔴' };
  const g10 = grade(p.pm10, [30, 80, 150]), g25 = grade(p.pm2_5, [15, 35, 75]);
  const embed = {
    title: `${icon} ${PLACE} 날씨`,
    description: `**${WMO[code] ?? code}**, 현재 **${c.temperature_2m}°C** (체감 ${c.apparent_temperature}°C)`,
    color,
    fields: [
      { name: '🌡️ 오늘 최저/최고', value: `${d.temperature_2m_min[0]}° / ${d.temperature_2m_max[0]}°`, inline: true },
      { name: '☔ 강수확률', value: `${d.precipitation_probability_max[0]}%`, inline: true },
      { name: '💧 습도 · 💨 풍속', value: `${c.relative_humidity_2m}% · ${c.wind_speed_10m}km/h`, inline: true },
      { name: '😷 미세먼지 (PM10)', value: `${dot[g10] ?? '⚪'} ${g10} (${p.pm10}㎍/㎥)`, inline: true },
      { name: '🔬 초미세먼지 (PM2.5)', value: `${dot[g25] ?? '⚪'} ${g25} (${p.pm2_5}㎍/㎥)`, inline: true },
    ],
    footer: { text: '미세먼지는 모델 추정치로 실측값과 다를 수 있습니다' },
    timestamp: new Date().toISOString(),
  };

  // 디스코드 전송 (실패해도 위 파일 저장은 이미 끝난 상태)
  const hook = process.env.DISCORD_WEBHOOK_URL;
  if (!hook) { console.log('디스코드: DISCORD_WEBHOOK_URL 없음, 전송 건너뜀'); return; }
  try {
    const r = await fetch(hook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ embeds: [embed] }),
      signal: AbortSignal.timeout(15000),
    });
    console.log(r.ok ? '디스코드: 전송 완료' : `디스코드: 전송 실패 (HTTP ${r.status})`);
  } catch (e) {
    console.log('디스코드: 전송 실패 -', e.message);
  }
})().catch(e => { console.error('실패:', e.message); process.exit(1); });
