# 실제 검색어에 맞춘 도구와 설명

2026년 12월 28일 · 기준 679046f · Search Console의 최근 28일 검색어에서 페이지가 답하지 못하는 의도를 찾아 채운다. 검색 수치는 공개 저장소에 넣지 않는다.

| 검색 의도 | 지금 | 변경 |
|---|---|---|
| compress text file, compress txt | 텍스트를 붙여 넣는 압축만 있고 파일을 열거나 저장할 수 없다 | 파일을 열어 ZIP이나 GZIP으로 저장하는 `/compress-text-file` 추가 |
| aes gcm online | 제목이 Encrypt Text Online이라 AES가 앞에 나오지 않는다 | 영어 제목을 AES Encryption Online, AES Decryption Online으로 변경 |
| convert wallet address to private key, generator with balance | 관련 설명이 주소 유도 문단에 섞여 있다 | 불가능한 이유를 질문과 답으로 분리 |
| 러시아어 키 생성 검색 | 도구와 사용법만 있다 | 같은 질문의 러시아어 답과 FAQ 구조화 데이터 추가 |

```text
/compress-text-file
Compress a Text File Online
[ 파일 선택 또는 놓기 ]   한 개, 50 MiB까지
[ ZIP (.zip) ▾ ]
[Clear]                         [Compress file]
52,000 bytes → 9,000 bytes (83% smaller)
Download notes.txt.zip
질문별 설명 · 크기 비교 표 · FAQ · 광고 · 관련 도구
```

## 결정

- 파일 기능을 `/compression`에 넣지 않고 별도 주소로 만든다. 영어 압축 페이지는 [광고 위치 실험](../2026-12-15-localized-pages/design.md) 중이라 도구 화면과 광고 앞 설명을 바꾸면 완료율을 비교할 수 없다. 광고 뒤 설명과 관련 도구에서 새 주소로 연결한다.
- 비슷한 주소를 더 만들지 않는다. 기계가 만든 것으로 보이는 검색어의 노출은 수요로 보지 않는다.
- 파일은 브라우저의 Worker에서 압축하고 전송하거나 저장하지 않는다. 분석에는 형식과 성공 여부만 보내고 파일 이름과 크기는 넣지 않는다.
- 광고는 설명 아래에 한 개만 두어 내려받기 링크와 분리한다.
- 러시아어 외 언어의 질문은 검색 노출이 확인되면 추가한다.

## 검증과 공개

웹 개발 환경 L1. 압축 결과를 다시 풀어 파일 이름과 내용이 같은지 단위 테스트와 브라우저 검사로 확인한다. 전체 회귀는 PR의 mobile과 full이 실행한다. 데스크톱과 360px 어두운 테마 화면을 직접 본다. 병합하면 GitHub Pages에 공개되며 장애 시 PR을 되돌린다.

공개 뒤 28일을 이전 28일과 비교한다. 새 주소의 검색 클릭과 압축 성공 사용자, `/compression`의 같은 검색어 순위 변화를 함께 보고, 두 주소가 같은 검색어를 나눠 가지면 실험이 끝난 뒤 합친다.
