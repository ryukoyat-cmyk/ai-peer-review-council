# AI Peer Review Council

서로 다른 LLM 공급자의 모델을 5명의 심사위원으로 구성하여 학술논문을 독립 심사하고, 상호 재검토 후 Editor/Meta Reviewer가 종합판정을 생성하는 Next.js 웹앱입니다.

## 주요 기능

- PDF 드래그앤드롭/파일 선택 및 브라우저 텍스트 추출
- OpenAI, Anthropic, Google Gemini 모델 목록 자동 조회
- 5인 독립 심사 → 상호 재검토 → Editor 종합평가
- Raw JSON 대신 사람이 읽기 쉬운 심사보고서 UI
- Major Issue 심각도 카드, 합의/이견 분리, Minor Issue 접기
- Reviewer 탭 보기 및 수정 체크리스트
- DOCX/PDF 결과 다운로드
- 선택적 `APP_ACCESS_CODE` 보호

## 환경변수

Vercel 또는 `.env.local`에 다음 값을 설정합니다. **실제 키는 GitHub에 커밋하지 마세요.**

```bash
OPENAI_API_KEY=
ANTHROPIC_API_KEY=
GEMINI_API_KEY=
APP_ACCESS_CODE= # 선택사항
```

## 로컬 실행

```bash
npm install
npm run dev
```

## 배포

Vercel에서 이 저장소를 Import한 뒤 Environment Variables를 등록하고 배포합니다.

## 보안

- `.env*`는 `.gitignore`로 제외됩니다(`.env.example` 제외).
- API 키는 브라우저로 전달되지 않고 서버 Route Handler에서만 사용됩니다.
- 공개 배포 시 `APP_ACCESS_CODE` 또는 별도의 인증 계층을 권장합니다.
- 업로드된 PDF 원문은 현재 기본 구현에서 영구 저장하지 않습니다.

## 라이선스

라이선스는 아직 지정하지 않았습니다.
