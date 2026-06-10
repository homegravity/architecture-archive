# Architecture Works Archive Starter

온라인 건축 작품 전시관 사이트 스타터 템플릿입니다.

## 실행 방법

```bash
npm install
npm run dev
```

브라우저에서 터미널에 표시되는 localhost 주소로 접속하면 됩니다.

## 나중에 이미지 교체하는 방법

1. `public/images/project-01` 같은 작품별 폴더에 이미지를 넣습니다.
2. `src/data/projects.js`에서 이미지 경로와 설명만 수정합니다.
3. 작품을 추가하려면 `projects` 배열에 객체 하나를 복사해서 추가하면 됩니다.

## 주요 구조

```text
src
 ├─ components
 ├─ data/projects.js
 ├─ pages
 ├─ styles/global.css
 ├─ App.jsx
 └─ main.jsx
```

## 보호 기능 안내

이 템플릿은 우클릭 방지, 드래그 방지, 텍스트 선택 방지, 이미지 오버레이를 포함합니다. 다만 웹에 표시되는 자료의 스크린샷을 100% 막는 것은 불가능하므로 원본 고해상도 자료는 업로드하지 않는 것을 권장합니다.

## GitHub + Vercel 배포 메모

### GitHub 업로드
```bash
git init
git add .
git commit -m "Initial architecture archive site"
git branch -M main
git remote add origin https://github.com/계정명/저장소명.git
git push -u origin main
```

### Vercel 배포
1. Vercel 로그인
2. Add New Project
3. GitHub 저장소 선택
4. Framework Preset: Vite
5. Build Command: npm run build
6. Output Directory: dist
7. Deploy

`vercel.json`은 React Router 경로(`/works/project-01` 등)에서 새로고침해도 404가 나지 않게 하기 위한 설정입니다.
