# 배정민 · 개발자 포트폴리오 v1

충북대학교 소프트웨어학부 실적 제출용 포트폴리오입니다. Astro, TypeScript, CSS를 사용하며 학업, 기술 스택, 성장 타임라인, 클라우드 실습, 교내 활동과 학부 프로젝트 상세 페이지를 제공합니다.

## 로컬 실행

Node.js 24와 npm을 사용합니다.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

`dev`는 콘텐츠 편집용이고 `preview`는 직전에 생성한 `dist/` 확인용입니다. 두 서버 모두 로컬에서만 접속할 수 있습니다.

## 콘텐츠 갱신

- 홈 콘텐츠는 `src/data/portfolio.ts`에서 수정합니다. 새 활동은 `activities`에 추가합니다. 자격 섹션은 현재 공개 범위에서 제외합니다. 타임라인 `journey`에는 시점이 확인된 학습 기록과 근거 링크를 순서대로 추가합니다. 클라우드 항목은 `cloudPractice.steps`에 완료한 작업을 기록합니다.
- 학부 프로젝트는 `src/data/projects.ts`의 `academicProjects`에 추가합니다. 중복되지 않는 영문 소문자·하이픈 `slug`, 이름, 연도, 상태, 요약, 사용 기술, 문제 정의와 구현 내용을 작성하면 홈 카드와 `/projects/<slug>/`가 함께 생성됩니다. 검증 결과, 한계, 다음 단계, 소스 링크는 근거와 공개 범위를 확인한 뒤 입력합니다.
- 프로젝트 이미지는 승인된 실제 화면이나 직접 만든 그림만 `public/images/`에 두고, `image`에 상대 경로, 이미지 설명, 원본 너비·높이를 지정합니다. 출처나 그림 설명이 필요하면 `caption`을 추가합니다. 상세 페이지의 제목·설명과 이미지가 소셜 공유 메타데이터에도 사용됩니다.
- 블로그는 글이 준비되면 `src/pages/blog/<slug>.md`를 추가합니다. 아래 frontmatter와 본문을 작성하면 `/blog/<slug>/`에 정적 페이지가 생성됩니다. 글 목록과 메뉴를 추가할 때도 내부 주소는 `src/paths.ts`의 `sitePath()`를 사용합니다.

```yaml
---
layout: ../../components/Layout.astro
title: "글 제목 | 배정민"
description: "글의 핵심을 한 문장으로 정리"
---
```

## GitHub Pages 배포 준비

[`pages.yml`](.github/workflows/pages.yml)은 PR과 push에서 빌드를 확인합니다. 배포는 기본 브랜치에서 사용자가 직접 워크플로를 실행하거나, 아래 자동 배포 설정을 켠 뒤 기본 브랜치에 push할 때 진행됩니다. Pages 설정이 반환하는 도메인과 하위 경로를 빌드에 적용하고 `dist/`만 배포합니다.

결과 확인 후 다음 순서로 설정합니다.

1. 공개 저장소에 올리기 전 커밋할 파일과 기존 커밋 이력을 확인합니다. `private/`, 로컬 기획·감사 문서, 브라우저 기록, 환경 변수 파일은 Git에서 제외합니다. 이미 추적된 파일에는 `.gitignore`가 적용되지 않습니다.
2. `npm run build`를 실행하고 `dist/`에 승인된 페이지와 이미지가 있는지 확인합니다. 현재 개인 프로젝트 원본과 이미지, 비공개 주소나 계정 정보가 출력에 없는지 확인합니다.
3. GitHub 저장소의 **Settings → Pages → Source**에서 **GitHub Actions**를 선택합니다. **Actions → Check and deploy portfolio → Run workflow**에서 기본 브랜치를 선택하면 첫 배포가 실행됩니다.
4. 이후 자동 배포가 필요할 때 **Settings → Secrets and variables → Actions → Variables**에서 `PAGES_AUTO_DEPLOY` 값을 `true`로 설정합니다.
5. 검색 노출까지 승인한 뒤 `src/components/Layout.astro`에서 robots 메타 태그를 변경합니다. `noindex`는 검색 노출을 제어하며 공개 URL의 접근을 차단하지 않습니다.

저장소 하위 경로는 배포 없이 아래처럼 확인할 수 있습니다.

```sh
PAGES_SITE=https://example.github.io PAGES_BASE=/portfolio npm run build
PAGES_SITE=https://example.github.io PAGES_BASE=/portfolio npm run preview
```

브라우저에서 미리보기 주소에 `/portfolio/`를 붙여 시작합니다. [Astro GitHub Pages 가이드](https://docs.astro.build/en/guides/deploy/github/)
