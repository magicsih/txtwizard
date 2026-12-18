# 영어 도구 4종의 질문형 설명

2026년 12월 18일 · 기준 8553730 · Google 검색의 AI 개요와 AI 모드는 질문형 검색에 답할 때 일반 검색 상위 페이지를 출처로 링크한다. GA4의 생성형 AI 보고서가 이 노출과 클릭을 페이지별로 보여 주므로, 사용자가 많은 영어 압축, 암호화, 복호화, 키 생성 페이지에 실제 검색 질문에 답하는 설명을 넣는다. Google은 이 기능에 별도 파일이나 마크업이 필요 없다고 안내하므로 llms.txt와 새 구조화 데이터는 만들지 않는다.

```text
/encryption
[ 도구 ]  관련 도구
테스트 벡터 · 사용 방법
AES-GCM or AES-CBC: which should I use?          첫 문장에 답, 근거, 도구로 재현하는 예시
What is the IV, and does it need to be secret?
AES-128 or AES-256: what is the difference?      [ 키와 IV 길이 표 ]
Is AES-256 safe against quantum computers?
Why is the encrypted text longer than the original?  [ 암호문 길이 표 ]
Frequently Asked Questions
```

## 범위

- 질문은 Google 자동완성(미국, 영어)에 실제로 나온 검색어에서 고른다. 예를 들어 aes gcm vs cbc, how to decrypt aes without key, wif private key format, gzip vs zip, brotli vs gzip이다.
- 페이지마다 질문 4~5개를 제목으로 두고 첫 한두 문장에서 답한다. "What is Encryption?" 같은 일반론 문단은 질문 섹션으로 바꾸고 사용법과 기존 테스트 벡터는 유지한다.
- 본문의 예시 값은 도구와 같은 함수로 계산한다. 키 생성의 개인 키 1 예시는 빌드 시 `deriveKeysFromNumericInput`으로, 압축 크기 표는 `compressText`로, 암호문 길이 표는 길이 함수로 만든다. 도구가 만들지 않는 Brotli 크기만 상수로 두고 테스트가 Node.js로 다시 계산한다.
- 화면의 FAQ와 FAQPage 구조화 데이터는 같은 배열에서 만든다.
- 영어 페이지만 바꾼다. 15개 언어판은 공개 28일 뒤 생성형 AI 보고서에서 노출이 생긴 주제부터 번역을 검토한다.
- 암호와 비트코인, 압축 형식에 관한 서술은 FIPS 197, NIST SP 800-38A와 800-38D, RFC 1950~1952, 7932, 9110, 비트코인과 이더리움 원문으로 확인한다.

## 압축 페이지와 광고 위치 실험

영어 압축 페이지는 [광고 위치 실험](../2026-12-15-localized-pages/design.md) 중이다. 사용자가 이번 설명을 지금 함께 반영하고 실험 판정에서 Search Console 검색 클릭을 빼기로 했다. 광고가 두 번째 기간에 들어가는 첫 설명 묶음은 바꾸지 않아 두 광고 위치는 그대로다. 바꾸는 것은 광고 뒤 설명뿐이다. 완료율과 AdSense 수익, 페이지 RPM 판정은 그대로 둔다.

## 검증과 공개

웹 개발 환경에서 L1로 작성자가 실행한다. 바뀌는 것은 본문과 구조화 데이터이고 도구 동작은 그대로다. 예시 값과 길이 표, 압축 크기, IV가 틀렸을 때의 동작은 단위 테스트를 먼저 작성한다. 브라우저 회귀 mobile과 full에서 FAQ 구조화 데이터와 화면 FAQ의 일치, 질문 섹션, 키 1 예시와 도구 출력의 일치를 확인한다. 데스크톱과 360px 어두운 테마 화면을 캡처해 직접 본다. 기존 도구 설명의 교체이므로 UI 개편으로 보지 않는다.

PR 검사 뒤 병합해 GitHub Pages에 공개하고 실주소를 확인한다. 사이트맵 수정일과 IndexNow는 기존 배포 흐름이 바뀐 주소만 처리한다. 장애 시 PR을 되돌린다.

## 효과 측정

공개일 앞뒤 28일 동안 네 페이지의 GA4 생성형 AI 보고서 노출과 클릭, Search Console의 질문형 검색어 노출을 비교한다. 표본이 작으면 결론을 보류하고 한 주기를 더 본다. 검색 순위와 AI 기능 노출은 보장되지 않는다.
