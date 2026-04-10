# 약찾사 (YakFinder) - 전국 의약품 검색 & 약국 찾기

## 프로젝트 개요

약찾사는 한국의 의약품 검색과 약국 찾기를 위한 Next.js 14 기반 웹 애플리케이션입니다. 식약처 공공데이터를 활용하여 사용자들이 의약품 정보와 전국 약국 위치를 쉽게 검색할 수 있도록 제공합니다.

### 핵심 기능

- **약 검색**: 약 이름으로 검색하여 효능, 부작용, 복용방법 등 상세 정보 제공
- **약국 찾기**: 전국 약국의 위치, 전화번호, 영업시간 검색
- **알약 식별**: 약의 모양과 색상으로 약을 식별하는 기능
- **증상 검색**: 증상이나 효능 기반 약물 검색

## 기술 스택

- **Framework**: Next.js 14
- **Runtime**: React 18
- **Styling**: Tailwind CSS 3
- **Language**: TypeScript
- **Deployment**: Vercel

## 프로젝트 구조

```
yakfinder/
├── public/                          # 공개 정적 파일
│   ├── favicon.svg                  # 파비콘
│   ├── a1b2c3d4e5f6g7h8.txt         # IndexNow 인증키
│   └── google7fc465f60d397860.html  # Google 사이트 인증
├── src/
│   ├── app/
│   │   ├── layout.tsx               # 루트 레이아웃 (메타데이터, 스키마 포함)
│   │   ├── page.tsx                 # 홈페이지
│   │   ├── globals.css              # 전역 스타일
│   │   ├── not-found.tsx            # 404 페이지
│   │   ├── opengraph-image.tsx      # OG 이미지 생성
│   │   ├── robots.ts                # robots.txt 설정
│   │   ├── manifest.ts              # PWA 매니페스트
│   │   ├── sitemap.ts               # XML 사이트맵
│   │   ├── api/
│   │   │   ├── drug-search/route.ts          # 의약품 검색 API
│   │   │   ├── pharmacy-search/route.ts      # 약국 검색 API
│   │   │   └── indexnow/route.ts            # IndexNow API
│   │   ├── pharmacy/page.tsx         # 약국 찾기 페이지
│   │   ├── identify/page.tsx         # 알약 식별 페이지
│   │   ├── privacy-policy/page.tsx   # 개인정보 처리방침
│   │   └── terms/page.tsx            # 이용약관
│   └── components/
│       └── DrugSearch.tsx            # 약 검색 클라이언트 컴포넌트
├── tailwind.config.ts               # Tailwind 설정
├── tsconfig.json                    # TypeScript 설정
├── next.config.js                   # Next.js 설정
├── postcss.config.js                # PostCSS 설정
├── package.json                     # 프로젝트 의존성
└── .gitignore                       # Git 무시 설정
```

## SEO & 모니터링 (21가지 항목)

### 1. 메타데이터
- [x] Meta title, description, keywords
- [x] Open Graph 설정
- [x] Twitter Card 설정
- [x] Robots 메타태그

### 2. 구조화된 데이터 (JSON-LD)
- [x] BreadcrumbList 스키마
- [x] Organization 스키마
- [x] WebSite 스키마
- [x] FAQPage 스키마
- [x] SoftwareApplication 스키마
- [x] Article 스키마
- [x] Speakable 스키마

### 3. 검색 엔진 최적화
- [x] XML Sitemap (sitemap.ts)
- [x] robots.txt (robots.ts)
- [x] Canonical URL
- [x] Alternate Language Tags

### 4. 구글 서비스
- [x] Google Analytics 4 (G-P04TH8XJJ9)
- [x] Google Search Console (2개 인증 토큰)
- [x] Google AdSense (ca-pub-4361110443201092)

### 5. 성능 최적화
- [x] DNS Prefetch
- [x] Preconnect
- [x] Image Optimization
- [x] CSS 변수 기반 테마

### 6. 추가 기능
- [x] IndexNow API (a1b2c3d4e5f6g7h8)
- [x] PWA Manifest
- [x] OG Image Generation
- [x] 404 Custom Page

## 설치 및 실행

### 사전 요구사항
- Node.js 18+ 
- npm 또는 yarn

### 설치

```bash
cd /sessions/pensive-wizardly-bardeen/mnt/서싸/yakfinder
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000` 접속

### 빌드 및 프로덕션 실행

```bash
npm run build
npm start
```

## 환경 변수

`.env.local` 파일을 생성하고 다음을 설정하세요:

```env
# 의약품 검색 API
DRUG_API_KEY=your_api_key_here

# 약국 검색 API
PHARMACY_API_KEY=your_api_key_here

# Google Analytics
NEXT_PUBLIC_GA_ID=G-P04TH8XJJ9
```

## 색상 테마

- Primary: `#059669` (Emerald Green)
- Light: `#34d399`
- Background: `#f0fdf4` (Very Light Green)
- Text: `#1a2e1a`
- Muted: `#6b8f6b`
- Border: `#bbf7d0`

## API 통합

### 의약품 검색 API
- 엔드포인트: `https://apis.data.go.kr/1471000/DrbEasyDrugInfoService/getDrbEasyDrugList`
- 파라미터: `itemName`, `pageNo`, `numOfRows`, `type`

### 약국 검색 API
- 엔드포인트: `https://apis.data.go.kr/B552657/ErmctInsttInfoInqireService/getParmacyListInfoInqire`
- 파라미터: `Q0` (region), `pageNo`, `numOfRows`, `type`

## 배포

Vercel에 배포하기 (권장):

```bash
npm install -g vercel
vercel
```

또는 GitHub 연동으로 자동 배포 설정

## 라이선스

MIT License

## 문의

contact@yakfinder.app

---

**마지막 업데이트**: 2026년 4월 10일
