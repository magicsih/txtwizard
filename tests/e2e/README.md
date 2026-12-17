# 웹 브라우저 회귀 검사

Node 24에서 `npm ci`를 실행한다. 공용 Playwright가 있으면 그 가상환경의 Python을 사용한다. 다른 환경에서는 가상환경에 `python -m pip install -r tests/e2e/requirements.txt`와 `python -m playwright install chromium`을 실행한다.

저장소 루트에서 `npm run dev -- --host 127.0.0.1 --port 5191 --strictPort`로 개발 서버를 실행하고 다른 터미널에서 아래 명령을 실행한다. 포트를 바꾸면 각 명령에도 `--port`로 같은 번호를 지정한다.

```sh
python tests/e2e/run.py desktop
python tests/e2e/run.py mobile
python tests/e2e/run.py editions
python tests/e2e/run.py full
```

각 실행은 별도 브라우저에서 로컬 개발 서버 이외의 요청을 차단한다. desktop은 검색, 메뉴와 분야별 전체 링크, 저장과 재방문, 언어 전환을 검사한다. mobile은 같은 경로를 360px 다크 모드와 저장 거부 상태로 확인한다. editions는 홈 광고의 위치, 언어 전환과 기록, 키 생성과 압축, 암호화와 복호화의 16개 언어별 입력과 출력, 대표 주소와 언어별 링크를 확인한다. desktop과 mobile은 그중 4개 언어를 실행한다. full은 desktop과 전체 도구의 실제 출력, editions를 모두 확인한다. PR에서 mobile과 full을 실행한다.

도구를 추가할 때 디렉터리 테스트와 run.py의 TOTAL을 함께 갱신한다. 공통 입력 양식을 쓰는 도구에는 유효한 기본값과 기대 결과의 핵심 문자열을 지정한다. 별도 화면의 경우 경로에 맞는 조작과 출력 검사를 추가한다. 링크 수가 맞아도 검증 경로가 없거나 기대 결과가 다르면 실패해야 한다. 자동 검사 외에 화면과 사용성은 묶음마다 독립적으로 검수한다.

암호화폐 17종은 공개 표준 예제와 합성 수치만 사용한다. 주소 이력은 Playwright가 응답을 대신하며 동의 전 요청, 동의 재사용, 주소 변경 후 이전 요청, 오류와 노출 한계를 검사한다. mobile에서도 한국어와 아랍어 전환 후 입력 초기화를 확인한다. full과 editions에서 목록 페이지를 포함한 288개 언어별 경로의 제목, 문서 언어, 대표 주소와 대체 링크를 로컬 서버에서 대조한다. 계산기 8종은 언어별 설명이, 목록 페이지는 같은 언어의 도구 이름과 링크가 정적 HTML에 있는지 확인한다.
