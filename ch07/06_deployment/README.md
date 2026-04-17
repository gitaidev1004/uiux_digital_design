# 06 — 서비스 배포 설정

> 교재 Chapter 7.6 해당

## 개요

Vercel 배포 및 도메인 연결에 필요한 설정 파일 모음입니다.

## 파일 설명

| 파일 | 설명 |
|------|------|
| `vercel.json` | Vercel 배포 설정 (라우팅, 헤더, 리디렉션) |
| `.env.example` | 환경 변수 템플릿 (팀원 공유용) |
| `.gitignore` | Git 제외 파일 목록 |
| `robots.txt` | 검색엔진 크롤러 허용/차단 설정 |
| `sitemap.xml` | 전체 페이지 URL 목록 (SEO) |
| `analytics.js` | Google Analytics 4 + 이벤트 추적 |
| `index.html` | GA4 + OG Tags + SEO 완성 HTML 템플릿 |

## Vercel 배포 단계

```bash
# Step 1: GitHub 저장소 준비
git init
git add .
git commit -m "Initial commit: gov24 redesign"
git branch -M main
git remote add origin https://github.com/[username]/gov24-redesign.git
git push -u origin main

# Step 2: Vercel 연결
# vercel.com → GitHub 로그인 → Add New Project
# → GitHub 저장소 선택 → Deploy

# Step 3: Vercel CLI로 배포 (선택)
npm i -g vercel
vercel --prod
```

## 도메인 연결 DNS 설정

```
# www 서브도메인 (CNAME)
Type:  CNAME
Host:  www
Value: cname.vercel-dns.com
TTL:   Auto

# 루트 도메인 (A 레코드)
Type:  A
Host:  @
Value: 76.76.21.21
TTL:   Auto
```

DNS 전파 시간: 수분 ~ 48시간 (평균 30분)

## 환경 변수 설정

```bash
# 로컬: .env 파일 생성 (.gitignore에 포함됨)
cp .env.example .env
# 값 직접 입력

# Vercel: 대시보드 → Settings → Environment Variables
# 또는 CLI:
vercel env add VITE_API_BASE_URL
```

## 배포 후 확인 체크리스트

- [ ] 배포 URL 정상 접속
- [ ] HTTPS 인증서 정상 (자물쇠 아이콘)
- [ ] 모든 내부 링크 동작
- [ ] Google Search Console 사이트 등록
- [ ] sitemap.xml 제출
- [ ] PageSpeed Insights 점수 확인

## 호스팅 플랫폼 비교

| 플랫폼 | 무료 플랜 | 권장 용도 |
|--------|----------|----------|
| Framer Sites | framer.app 도메인 | Framer 프로젝트 |
| Vercel | Hobby 플랜 무료 | React/Next.js |
| Netlify | 100GB/월 무료 | HTML/CSS/Vue |
| GitHub Pages | 완전 무료 | HTML/CSS 정적 |
| Cloudflare Pages | 무제한 무료 | 정적 사이트 |
