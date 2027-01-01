# 쁏 포트폴리오

## 처음 올리기
1. GitHub에서 `bbyut.github.io`라는 공개 저장소를 만듭니다.
2. 저장소의 **Settings → Pages → Source**를 **GitHub Actions**로 바꿉니다.
3. 이 폴더의 내용을 모두 올립니다. `.github` 폴더도 꼭 포함하세요. 웹 업로드에서는 숨김 폴더가 빠질 수 있습니다.
4. Actions 탭의 작업이 끝나면 배포됩니다. 이어서 아래 **도메인 연결**을 진행하세요.

## 작품 추가하기
`sites.json`의 `works`에 한 줄을 추가합니다.

```json
{ "repo": "저장소이름", "name": "작품 이름", "group": "sim", "added": "2027.01.02", "updated": "2027.01.02", "text": "한 줄 설명", "tags": "검색용 낱말" }
```

- `added`: 저장소에 처음 올린 날, `updated`: 최근 업데이트한 날
- `group`: sim, play, character, motion, make, text, etc 중 하나
- 화면 이미지: `img/저장소이름.webp` (640×427). 없으면 이름이 적힌 색 판이 나옵니다.
- 대표작으로 올리려면 `featured`에 `story`(개발 배경), `play`(즐기는 법), `keywords` 3개를 적고 `img/저장소이름-large.webp` (1080×720)를 넣습니다.
- 웹에서 실행되지 않는 작품은 `"kind": "PC 프로그램"`처럼 적습니다. 그러면 GitHub로 연결됩니다.
- 주소가 따로 있는 작품은 `"url": "https://..."`을, 저장소가 비공개인 작품은 `"private": true`를 적습니다. 비공개 작품에는 소스 코드 링크가 나오지 않습니다.

내 컴퓨터에서 미리 보려면 `node build.mjs`를 실행하고 `index.html`을 엽니다.

## 도메인 연결
작품 링크는 모두 `https://bbyut.com/저장소이름/` 입니다. **도메인이 연결되기 전에는 링크가 열리지 않습니다.**

1. GitHub 계정 Settings → Pages에서 `bbyut.com` 소유를 인증합니다.
2. Cloudflare DNS에 아래 기록을 **DNS only**로 넣습니다.
   - `A` `@` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 (각각 한 줄씩 네 개)
   - `CNAME` `www` → bbyut.github.io
3. 이 저장소의 Settings → Pages → Custom domain에 `bbyut.com`을 넣습니다.
4. 인증서가 나오면 **Enforce HTTPS**를 켭니다.

다른 저장소에는 도메인을 따로 넣지 않아도 `bbyut.com/저장소이름/`으로 열립니다.
주소를 바꾸려면 `sites.json` 맨 위의 `site`와 `links`를 고칩니다.
