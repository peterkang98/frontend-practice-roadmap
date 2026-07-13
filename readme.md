# Frontend Roadmap Challenge 🚀
### Spring Boot 백엔드 개발자의 프론트엔드 실전 훈련 기록

백엔드(Spring Boot)는 익숙하지만 프론트엔드는 감을 유지하기 어려웠던 상황에서 시작한 개인 로드맵입니다.
**AI에게 프론트엔드를 통째로 맡기지 않고, 직접 설계·구현하는 것**을 원칙으로 진행합니다.

---

## 🎯 목표

- HTML/CSS 기초부터 Next.js + Spring Boot 풀스택까지 단계별로 프로젝트를 직접 구현
- 매 프로젝트마다 "AI 없이 먼저 시도 → 막히면 원리만 질문 → 완료 후 리뷰" 원칙 준수
- 백엔드 API 설계 강점을 프론트엔드 학습에 레버리지 (타입 자동 동기화 등)

## 🤖 AI 사용 원칙

| 단계 | 내용 | 허용 범위 |
|---|---|---|
| 1. 직접 구현 | 새 기능/프로젝트 시작 시 최소 1시간은 혼자 | 코드 생성 요청 ❌ (검색/공식문서만) |
| 2. 막혔을 때 | 30분 이상 막히면 질문 가능 | "왜 안 되는지" 원리만 질문, 완성 코드 요청 ❌ |
| 3. 완료 후 | 기능 동작 확인 후 | 코드 리뷰/리팩토링 제안 ✅ |

## 🛠 기술 스택

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=next.js&logoColor=white)
![Tailwind](https://img.shields.io/badge/TailwindCSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-433E38?style=flat-square)
![TanStack Query](https://img.shields.io/badge/TanStack%20Query-FF4154?style=flat-square&logo=reactquery&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-6DB33F?style=flat-square&logo=springboot&logoColor=white)

## 📁 폴더 구조

```
.
├── phase-0-landing-page/        # HTML/CSS 반응형 랜딩페이지
├── phase-1-vanilla-ts/          # Todo / 계산기 / 캐러셀
├── phase-2-board-react/         # React + TS 게시판 (Mock API)
├── phase-3-kanban/              # Zustand + dnd-kit 칸반보드
├── phase-4-nextjs-migration/    # Next.js App Router 전환 + 블로그
├── phase-5-fullstack/           # Next.js + Spring Boot 풀스택 (핵심)
├── phase-6-realtime-chat/       # WebSocket 실시간 채팅
├── phase-7-production/         # 테스트/최적화/배포
└── README.md
```

## ✅ 진행 상황

| Phase | 프로젝트 | 상태 | 회고 |
|---|---|---|---|
| 0 | 반응형 랜딩페이지 (HTML/CSS) | ⬜ 진행 전 | |
| 1 | Todo / 계산기 / 캐러셀 (Vanilla TS) | ⬜ 진행 전 | |
| 2 | 게시판 (React + TS) | ⬜ 진행 전 | |
| 3 | 칸반보드 (Zustand + dnd-kit) | ⬜ 진행 전 | |
| 4 | Next.js App Router 전환 | ⬜ 진행 전 | |
| 5 | Spring Boot 풀스택 연동 ⭐ | ⬜ 진행 전 | |
| 6 | 실시간 채팅 | ⬜ 진행 전 | |
| 7 | 테스트/최적화/배포 | ⬜ 진행 전 | |

## 📚 로드맵 원본 문서

전체 로드맵(페이지 구성, 접근 순서, 완료 체크리스트 포함)은 [`ROADMAP.md`](./ROADMAP.md) 참고.

## 📝 회고 원칙

각 Phase 완료 후 아래 3개 질문에 짧게라도 답하고 커밋합니다:
1. AI 없이 직접 막혔던 지점은 어디였나?
2. 그걸 어떻게 해결했나?
3. 다음 프로젝트에 가져갈 배운 점은?