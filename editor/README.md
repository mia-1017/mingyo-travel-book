# 민교의 여행책자 편집기

보관 중인 여행책자 편집기와 HTML·CSS·JavaScript 소스입니다. 기본 예시로 시작하는 편집기이며, 완성된 여행 사진과 글은 저장소 루트의 공개 책자에 있습니다.

[편집기 열기](https://mia-1017.github.io/mingyo-travel-book/editor/outputs/TRIP_NOTE_Editor.html) · [완성된 여행책자 보기](https://mia-1017.github.io/mingyo-travel-book/)

## 사용하기

1. `outputs/TRIP_NOTE_Editor.html`을 다운로드해 Chrome 등 최신 브라우저로 엽니다.
2. 사진과 텍스트를 넣고 위치·크기·구성을 편집합니다.
3. **편집파일 저장**으로 사진과 글을 포함한 편집 가능한 HTML 파일을 보관합니다.
4. **웹페이지 내보내기**로 읽기용 책자 HTML을 저장합니다.

브라우저 내부의 자동 저장은 해당 브라우저와 기기에만 적용됩니다. 다른 기기에서 이어서 작업하려면 저장한 편집파일을 옮겨 열어 주세요. 외부 글꼴을 불러오려면 인터넷 연결이 필요합니다.

편집기에서 저장하거나 내보내기만 해서는 GitHub의 공개 책자가 바뀌지 않습니다. 공개 책자를 갱신하려면 내보낸 파일을 저장소에 별도로 반영해야 합니다.

## 소스와 빌드

- `src/`: 화면, 디자인, 편집 동작, 브라우저 저장, 책장 넘김 코드
- `scripts/build.mjs`: 소스를 단일 HTML로 묶는 스크립트
- `outputs/TRIP_NOTE_Editor.html`: 바로 실행할 수 있는 완성 파일
- `tests/`: 파일 내보내기·저장·책장 넘김 검증

Node.js 20 이상에서 별도 패키지 설치 없이 실행할 수 있습니다.

```sh
cd editor
npm run build
npm test
```

수정 후 빌드하면 `outputs/TRIP_NOTE_Editor.html`이 갱신됩니다.
