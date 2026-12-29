/**
 * 프로젝트별 상세 설계 요약 모달 (Case Study Modal).
 *
 * 본문 카드의 요약을 보완하되 글과 작은 썸네일이 겹겹이 쌓이지 않도록,
 * 각 탭은 [가로 전체 폭 대화면 쇼케이스 1개 + 핵심 문제 해결 3~4줄]로 한 화면 안에 읽히게 구성하고,
 * 세부 코드·테이블 전문은 상단 제출용 PDF(7p·8p·1p)로 바로 열람할 수 있게 연결한다.
 */

const PAPYRUS_DESIGN_SPEC_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>파피루스 사전 시스템 설계서 요약 (아키텍처 · 물리 ERD · REST API 분리)</strong>
    <span>요구사항 ID · 물리 테이블 정의 · 공개/관리자 API 명세 · Flyway V1~V5 기준 확정 후 개발</span>
  </div>
  <svg viewBox="0 0 1040 198" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="파피루스 시스템 설계서 아키텍처 및 물리 ERD">
    <defs>
      <marker id="csDesArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334687" />
      </marker>
    </defs>
    <rect x="4" y="6" width="322" height="186" rx="7" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="4" y="6" width="322" height="26" rx="7" fill="#1E293B" />
    <text x="16" y="23" font-size="11" font-weight="700" fill="#FFFFFF">1. 서버 역할 분리 아키텍처</text>
    <text x="16" y="49" font-size="10.1" font-weight="700" fill="#0F172A">React 19 · Three.js · Leaflet 웹 클라이언트</text>
    <text x="16" y="70" font-size="9.7" fill="#334155">· 공개 열람(/public/*) vs 관리자 편집(/admin/*)</text>
    <text x="16" y="94" font-size="10.1" font-weight="700" fill="#334687">Java 21 · Spring Boot 3 · JPA 메인 서버</text>
    <text x="16" y="114" font-size="9.7" fill="#334155">· 도메인 검증 · 단건 + IN 묶음 조회 · 촌수 계산</text>
    <text x="16" y="138" font-size="10.1" font-weight="700" fill="#0F172A">Python(FastAPI) AI 보조 서버 + MySQL 8</text>
    <text x="16" y="158" font-size="9.7" fill="#334155">· 개인정보 마스킹 · 빈칸 스키마 · 429 모델 전환</text>
    <text x="16" y="178" font-size="9.4" font-weight="700" fill="#475569">· Flyway(V1~V5) 스키마 버전 · JUnit 5 테스트</text>

    <line x1="328" y1="99" x2="356" y2="99" stroke="#334687" stroke-width="2" marker-end="url(#csDesArr)" />

    <rect x="360" y="6" width="344" height="186" rx="7" fill="#EEF2FF" stroke="#334687" stroke-width="1.5" />
    <rect x="360" y="6" width="344" height="26" rx="7" fill="#334687" />
    <text x="372" y="23" font-size="11" font-weight="700" fill="#FFFFFF">2. 핵심 물리 ERD · 테이블 정의서 (PK / FK)</text>
    <text x="372" y="49" font-size="9.8" font-family="monospace" font-weight="700" fill="#0F172A">polity (PK id, start_year, end_year INT)</text>
    <text x="372" y="67" font-size="9.5" fill="#334155">└ polity_place_span (FK polity_id, place_id) 직접통치 중복 차단</text>
    <text x="372" y="90" font-size="9.8" font-family="monospace" font-weight="700" fill="#0F172A">historical_event (PK id, FK parent_event_id)</text>
    <text x="372" y="108" font-size="9.5" fill="#334155">└ event_polity_role · event_causal_link (실존 사건 FK 제한)</text>
    <text x="372" y="131" font-size="9.8" font-family="monospace" font-weight="700" fill="#0F172A">person · polity_reign · person_family_edge</text>
    <text x="372" y="149" font-size="9.5" fill="#334155">└ kin_type(BLOOD / ADOPTED / SPOUSE) · 재임 기간 인덱스</text>
    <text x="372" y="175" font-size="9.4" font-weight="700" fill="#334687">→ 기원전(BC 음수) 부호 연도 복합 인덱스(start_year, end_year)</text>

    <line x1="706" y1="99" x2="734" y2="99" stroke="#334687" stroke-width="2" marker-end="url(#csDesArr)" />

    <rect x="738" y="6" width="298" height="186" rx="7" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="738" y="6" width="298" height="26" rx="7" fill="#1E293B" />
    <text x="750" y="23" font-size="11" font-weight="700" fill="#FFFFFF">3. 주요 REST API 명세 (경로 분리)</text>
    <text x="750" y="50" font-size="9.5" font-family="monospace" font-weight="700" fill="#1E40AF">GET  /api/v1/public/atlas/snapshot</text>
    <text x="750" y="67" font-size="9.2" fill="#475569">선택 연도 영토·재임 수장·전쟁/동맹선 반환</text>
    <text x="750" y="88" font-size="9.5" font-family="monospace" font-weight="700" fill="#1E40AF">GET  /api/v1/public/persons/{id}/genealogy</text>
    <text x="750" y="105" font-size="9.2" fill="#475569">세대별 IN 묶음 조회(6회 이내) 및 복합 촌수</text>
    <text x="750" y="126" font-size="9.5" font-family="monospace" font-weight="700" fill="#166534">POST /api/v1/admin/ai/events/fill-empty</text>
    <text x="750" y="143" font-size="9.2" fill="#475569">빈 필드 전용 스키마 호출 (기존 작성 글 보존)</text>
    <text x="750" y="164" font-size="9.5" font-family="monospace" font-weight="700" fill="#166534">POST /api/v1/admin/ai/events/draft</text>
    <text x="750" y="180" font-size="9.2" fill="#475569">트랜잭션 밖 LLM 호출 후 동명이인 POSSIBLE 격리</text>
  </svg>
</div>
`;

const PAPYRUS_TX_SEQ_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>외부 AI 호출 DB 트랜잭션 분리 시퀀스 &amp; JUnit 5 테스트 검증</strong>
    <span>10~25초 외부 LLM 대기 구간 HikariCP DB 커넥션 즉시 반납 및 429 예비 모델 자동 전환</span>
  </div>
  <svg viewBox="0 0 1040 190" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="외부 AI 호출 DB 트랜잭션 분리 시퀀스 다이어그램">
    <defs>
      <marker id="csTxArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334687" />
      </marker>
    </defs>
    <rect x="6" y="10" width="234" height="170" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.3" />
    <text x="18" y="32" font-size="10.6" font-weight="700" fill="#1E3A8A">1단계 · 사전 후보 조회 (짧은 읽기)</text>
    <text x="18" y="54" font-size="9.7" fill="#334155">· readOnly 트랜잭션으로 인접 연도·</text>
    <text x="18" y="71" font-size="9.7" fill="#334155">  참여국 후보 사건/인물만 빠르게 조회</text>
    <text x="18" y="96" font-size="9.7" font-weight="700" fill="#0F172A">· 조회 직후 HikariCP 커넥션 즉시 반납</text>
    <text x="18" y="116" font-size="9.5" fill="#475569">· 원문 내 이메일·전화번호 마스킹 처리</text>

    <line x1="242" y1="95" x2="270" y2="95" stroke="#334687" stroke-width="2" marker-end="url(#csTxArr)" />

    <rect x="274" y="10" width="256" height="170" rx="6" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.4" />
    <text x="286" y="32" font-size="10.6" font-weight="700" fill="#92400E">2단계 · 트랜잭션 밖 Python LLM 호출</text>
    <text x="286" y="54" font-size="9.7" fill="#334155">· DB 커넥션을 점유하지 않은 상태에서</text>
    <text x="286" y="71" font-size="9.7" fill="#334155">  10~25초 외부 LLM 응답 대기</text>
    <text x="286" y="96" font-size="9.7" font-weight="700" fill="#0F172A">· 429 한도 초과: 60분 제외 후 예비 모델</text>
    <text x="286" y="115" font-size="9.7" font-weight="700" fill="#0F172A">· 일시 지연: 90초 제외 후 즉시 우회</text>
    <text x="286" y="136" font-size="9.5" fill="#475569">· 전체 실패 시 수동 입력 폼으로 폴백</text>

    <line x1="532" y1="95" x2="560" y2="95" stroke="#334687" stroke-width="2" marker-end="url(#csTxArr)" />

    <rect x="564" y="10" width="470" height="170" rx="6" fill="#EEF2FF" stroke="#334687" stroke-width="1.4" />
    <text x="578" y="32" font-size="10.6" font-weight="700" fill="#334687">3단계 · 서버 정합성 검증 &amp; JUnit 5 테스트 케이스</text>
    <text x="578" y="55" font-size="9.6" fill="#1E293B">· TC-DOM-01: 동일 지역 직접 통치(DIRECT) 기간 중복 시 409 차단</text>
    <text x="578" y="75" font-size="9.6" fill="#1E293B">· TC-GEN-01: 다중 배우자·입양 5세대 가계도 선 오차 0px 및 복합 촌수 검증</text>
    <text x="578" y="95" font-size="9.6" fill="#1E293B">· TC-AI-01: 이미 작성된 제목·개요 필드의 응답 스키마 제외 및 보존 확인</text>
    <text x="578" y="115" font-size="9.6" fill="#1E293B">· TC-AI-02: 3글자 한국 이름 1자 차이 병합 차단 및 동명이인 POSSIBLE 격리</text>
    <text x="578" y="135" font-size="9.6" fill="#1E293B">· TC-OPS-01: 공개 조회(/public)와 편집·AI(/admin) 경로 분리 및 과금 차단</text>
    <text x="578" y="160" font-size="9.4" font-weight="700" fill="#334687">→ 상단 ‘시스템 설계서 (4p PDF)’에서 전체 테이블·API·테스트 명세 확인 가능</text>
  </svg>
</div>
`;

const BODUMCARE_ARCH_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>보듬케어 웹·모바일 멀티 앱 · 사내 Verdaccio 격리 · K8s 무중단 배포 구조</strong>
    <span>Nx 모노레포 · 요양·회계 NestJS 서버 + Next.js/React/RN · 사내 Verdaccio(외주 코드 보호) · 물리 MariaDB 3종 · Jenkins/K8s</span>
  </div>
  <svg viewBox="0 0 1040 216" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="보듬케어 멀티 앱 및 K8s 아키텍처 구조도">
    <defs>
      <marker id="csArchArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334687" />
      </marker>
    </defs>
    <rect x="4" y="6" width="808" height="204" rx="8" fill="#FFFFFF" stroke="#334687" stroke-width="1.5" />
    <text x="18" y="26" font-size="11.4" font-weight="700" fill="#334687">Nx 20 단일 모노레포 워크스페이스 (멀티 앱 통합 · 사내 Verdaccio 기반 외주 코드 비공개 SDK/린트 배포)</text>

    <rect x="18" y="38" width="232" height="122" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="28" y="56" font-size="10.5" font-weight="700" fill="#0F172A">클라이언트 앱 &amp; Verdaccio SDK</text>
    <text x="28" y="74" font-size="9.7" fill="#334155">· 센터 운영 ERP 웹 · 현장 직원 RN 앱</text>
    <text x="28" y="91" font-size="9.7" fill="#334155">· 보호자 소통·건강 리포트 앱 · 웹</text>
    <text x="28" y="108" font-size="9.7" fill="#334155">· 알림톡 명세서 · 법정 벡터 PDF 서버</text>
    <text x="28" y="125" font-size="9.7" fill="#334155">· 사회복지 회계 · 세무대행 기장 웹</text>
    <text x="28" y="146" font-size="9.4" font-weight="700" fill="#334687">@bodumcare/api-sdk (외주 readonly 배포)</text>

    <line x1="252" y1="100" x2="274" y2="100" stroke="#334687" stroke-width="1.7" marker-end="url(#csArchArr)" />

    <rect x="278" y="38" width="286" height="122" rx="6" fill="#EEF2FF" stroke="#A5B4FC" />
    <text x="288" y="56" font-size="10.5" font-weight="700" fill="#334687">백엔드 &amp; 인증·연동 계층 (TypeScript · NestJS)</text>
    <text x="288" y="75" font-size="9.9" font-weight="700" fill="#0F172A">요양 · 회계 NestJS API 서버 (HPA 2~6 파드)</text>
    <text x="288" y="92" font-size="9.4" fill="#334155">· 등·하원 출결(송영) · 건보공단 4종 동기화 · W4C · 바로빌</text>
    <text x="288" y="108" font-size="9.4" fill="#334155">· 4개 앱 독립 JWT · Reflector 메뉴 가드 · 청구 금액 검증</text>
    <text x="288" y="127" font-size="9.7" font-weight="700" fill="#0F172A">이종 물리 DB(스마트 키오스크·재활) 어르신 계정 매핑</text>
    <text x="288" y="145" font-size="9.2" fill="#64748B">기존 PHP API와 /api/v2 경로 분기 공존으로 중단 없이 단계 대체</text>

    <line x1="566" y1="100" x2="588" y2="100" stroke="#334687" stroke-width="1.7" marker-end="url(#csArchArr)" />

    <rect x="592" y="38" width="206" height="122" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="602" y="56" font-size="10.5" font-weight="700" fill="#0F172A">물리 MariaDB 분리 &amp; 스키마 관리</text>
    <text x="602" y="74" font-size="9.6" fill="#334155">1. 운영·공단 청구·회계 메인 DB</text>
    <text x="602" y="91" font-size="9.6" fill="#334155">2. 감사로그 전용 DB (90일 파기)</text>
    <text x="602" y="108" font-size="9.6" fill="#334155">3. 인지·보행 재활 서비스 DB</text>
    <text x="602" y="129" font-size="9.5" font-weight="700" fill="#334687">Prisma · Kysely 타입 쿼리</text>
    <text x="602" y="145" font-size="9.1" fill="#64748B">선행 마이그레이션 Job + 루틴 시딩/Diff</text>

    <rect x="18" y="168" width="780" height="30" rx="5" fill="#F1F5F9" stroke="#CBD5E1" />
    <text x="30" y="187" font-size="9.7" font-weight="700" fill="#0F172A">로컬 Docker 3개 물리 DB·프로시저 자동 시딩 표준화 &amp; 보안 — AES-256-GCM 주민번호 암호화 · 서버 암호화 쿠키 · ULID 알림톡</text>

    <line x1="814" y1="108" x2="840" y2="108" stroke="#334687" stroke-width="2" marker-end="url(#csArchArr)" />

    <rect x="844" y="6" width="192" height="204" rx="8" fill="#F8FAFC" stroke="#334687" stroke-width="1.5" />
    <text x="856" y="26" font-size="11" font-weight="700" fill="#334687">Jenkins &amp; Kubernetes</text>
    <text x="856" y="44" font-size="12" font-weight="700" fill="#0F172A">무중단 자동 배포</text>
    <text x="856" y="68" font-size="9.8" fill="#334155">1. 동적 빌드 파드 생성</text>
    <text x="856" y="90" font-size="9.8" fill="#334155">2. Nx affected &amp; 청구 통합 테스트</text>
    <text x="856" y="112" font-size="9.8" fill="#334155">3. BuildKit --secret 주입</text>
    <text x="856" y="134" font-size="9.8" fill="#334155">4. 선행 DB Migrate Job</text>
    <text x="856" y="156" font-size="9.8" fill="#334155">5. 파드 무중단 순차 교체 배포</text>
    <text x="856" y="178" font-size="9.8" fill="#334155">6. 독립 CronJob 배치 분리</text>
    <text x="856" y="198" font-size="9.8" font-weight="700" fill="#334687">→ 주간 점검 없는 배포</text>
  </svg>
</div>
`;

const BODUMCARE_PROC_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>DB 프로시저 버전 관리와 Prisma · Kysely 전환 (3단계)</strong>
    <span>DB 내부 프로시저 580여 개를 Git 코드로 관리한 뒤 도메인별 서버 코드로 전환</span>
  </div>
  <svg viewBox="0 0 1040 198" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="보듬케어 프로시저 3단계 전환 구조도">
    <defs>
      <marker id="csProcArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334687" />
      </marker>
    </defs>
    <rect x="4" y="6" width="320" height="186" rx="7" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.3" />
    <rect x="4" y="6" width="320" height="27" rx="7" fill="#991B1B" />
    <text x="16" y="24" font-size="11.2" font-weight="700" fill="#FFFFFF">1단계 · 초기 PHP + DB 블랙박스 프로시저</text>
    <text x="16" y="51" font-size="10.2" font-weight="700" fill="#7F1D1D">React(5자리 코드) → PHP → DB 루틴 583개</text>
    <text x="16" y="74" font-size="10.1" fill="#334155">· Git 밖 DB 내부에만 존재(전체 현황 파악 불가)</text>
    <text x="16" y="95" font-size="10.1" fill="#334155">· DB 툴 직접 수정 시 누가·언제 바꿨는지 무이력</text>
    <text x="16" y="116" font-size="10.1" fill="#334155">· 장애 시 롤백 불가 · 컬럼 변경 시 영향 화면 미추적</text>
    <text x="16" y="137" font-size="10.1" fill="#334155">· 개발·운영 DB 루틴 불일치 · 음수 반환코드 의존</text>
    <text x="16" y="162" font-size="9.7" font-weight="700" fill="#991B1B">→ 정산 로직 자동 테스트 및 모바일 확장 불가</text>

    <line x1="326" y1="99" x2="356" y2="99" stroke="#334687" stroke-width="2" marker-end="url(#csProcArr)" />

    <rect x="360" y="6" width="320" height="186" rx="7" fill="#FFFFFF" stroke="#64748B" stroke-width="1.4" />
    <rect x="360" y="6" width="320" height="27" rx="7" fill="#1E293B" />
    <text x="372" y="24" font-size="11.2" font-weight="700" fill="#FFFFFF">2단계 · 단일 루틴 코드 파일 &amp; 매핑 명세 통제</text>
    <text x="372" y="51" font-size="10.2" font-weight="700" fill="#0F172A">저장소로 전 루틴 추출 + 영향도 명세서 대조</text>
    <text x="372" y="74" font-size="10.1" fill="#334155">· 단일 루틴 코드 파일(약 2.8만 줄)로 전량 추출</text>
    <text x="372" y="95" font-size="10.1" fill="#334155">· 자동 반영 스크립트 및 PR 코드 리뷰·롤백 확보</text>
    <text x="372" y="116" font-size="10.1" fill="#334155">· 로컬 ↔ 운영 mysqldump 정규식 Diff로 누락 차단</text>
    <text x="372" y="137" font-size="10.1" fill="#334155">· 연결 명세표로 화면 ↔ 호출코드 영향 범위 확인</text>
    <text x="372" y="162" font-size="9.7" font-weight="700" fill="#475569">남은 한계: 2.8만 줄 동시 수정 충돌 · 문자열 SQL 오타</text>

    <line x1="682" y1="99" x2="712" y2="99" stroke="#334687" stroke-width="2" marker-end="url(#csProcArr)" />

    <rect x="716" y="6" width="320" height="186" rx="7" fill="#EEF2FF" stroke="#334687" stroke-width="1.5" />
    <rect x="716" y="6" width="320" height="27" rx="7" fill="#334687" />
    <text x="728" y="24" font-size="11.2" font-weight="700" fill="#FFFFFF">3단계 · /api/v2 NestJS + Prisma + Kysely 이관</text>
    <text x="728" y="51" font-size="10.2" font-weight="700" fill="#1E3A8A">일일 센터 운영 중단 없이 도메인별 서버 코드화</text>
    <text x="728" y="74" font-size="10.1" fill="#1E293B">· 기존 PHP와 /api/v2 경로 분기 공존으로 무중단 전환</text>
    <text x="728" y="95" font-size="10.1" fill="#1E293B">· Prisma: 3개 물리 DB 스키마 이력 관리 · 일반 CRUD</text>
    <text x="728" y="116" font-size="10.1" fill="#1E293B">· Kysely&lt;DB&gt;: .prisma 타입 기반 복잡 조인·집계 이관</text>
    <text x="728" y="137" font-size="10.1" fill="#1E293B">· 컴파일 단계 컬럼 오타 차단 + 실제 청구 금액 자동 검증</text>
    <text x="728" y="162" font-size="9.7" font-weight="700" fill="#334687">→ 수기 명세표는 자동 생성 @bodumcare/api-sdk로 대체</text>
  </svg>
</div>
`;

const BODUMCARE_SDK_NX_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>통합 API SDK · Nx 모노레포 · 사내 Verdaccio 외주 분리 구조</strong>
    <span>자동 생성 SDK로 클라이언트 통신을 통일하고 Nx 의존성 그래프로 연쇄 검증</span>
  </div>
  <svg viewBox="0 0 1040 192" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="보듬케어 API SDK 및 Nx 모노레포 연쇄 검증 구조도">
    <defs>
      <marker id="csSdkArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334687" />
      </marker>
    </defs>
    <rect x="4" y="6" width="290" height="180" rx="7" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="4" y="6" width="290" height="27" rx="7" fill="#1E293B" />
    <text x="16" y="24" font-size="11.1" font-weight="700" fill="#FFFFFF">1. 백엔드 API 작성 → SDK 함수 자동 생성</text>
    <text x="16" y="51" font-size="10.2" font-weight="700" fill="#0F172A">요양·회계 백엔드 (NestJS Controller · DTO)</text>
    <text x="16" y="73" font-size="10.0" fill="#334155">· Nestia가 DTO 타입뿐 아니라 실제 HTTP 호출 함수</text>
    <text x="16" y="92" font-size="10.0" font-weight="700" fill="#334687">  패키지(@bodumcare/api-sdk · @biz/api-sdk)</text>
    <text x="16" y="110" font-size="10.0" fill="#334155">  를 컨트롤러 코드에서 자동 생성</text>
    <rect x="16" y="124" width="266" height="48" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="26" y="142" font-size="9.7" font-weight="700" fill="#0F172A">효과: 클라이언트별 통신 구현 제거</text>
    <text x="26" y="159" font-size="9.4" fill="#475569">웹·RN·Next 어디서든 axios/fetch 직접 작성 불필요</text>

    <line x1="296" y1="96" x2="328" y2="96" stroke="#334687" stroke-width="2" marker-end="url(#csSdkArr)" />

    <rect x="332" y="6" width="356" height="180" rx="7" fill="#EEF2FF" stroke="#334687" stroke-width="1.5" />
    <rect x="332" y="6" width="356" height="27" rx="7" fill="#334687" />
    <text x="344" y="24" font-size="11.1" font-weight="700" fill="#FFFFFF">2. 그래서 Nx 20 모노레포로 통합한 이유 (사내 코어)</text>
    <text x="344" y="51" font-size="10.2" font-weight="700" fill="#1E3A8A">서버 + SDK + 10개 웹·앱을 단일 의존성 그래프로 연결</text>
    <text x="344" y="74" font-size="10.0" fill="#1E293B">· 센터 웹/앱(Webpack/RN) · 보호자 앱 · 세무 웹(Vite) · 문서 서버(Next)</text>
    <text x="344" y="95" font-size="10.0" fill="#1E293B">· 의존성 순서 자동 빌드로 서버 API 스펙이 바뀌면</text>
    <text x="344" y="114" font-size="10.0" font-weight="700" fill="#334687">  SDK 재생성 → 의존 프론트·앱 컴파일 에러가 배포 전 즉시 검출</text>
    <text x="344" y="136" font-size="10.0" fill="#1E293B">· 변경 영향이 있는 앱만 골라 빌드·테스트해 배포 시간 단축</text>
    <text x="344" y="159" font-size="9.6" font-weight="700" fill="#334155">+ Docker 초기화로 3개 물리 DB·프로시저 로컬 환경 표준화</text>

    <line x1="690" y1="96" x2="722" y2="96" stroke="#334687" stroke-width="2" marker-end="url(#csSdkArr)" />

    <rect x="726" y="6" width="310" height="180" rx="7" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="726" y="6" width="310" height="27" rx="7" fill="#1E293B" />
    <text x="738" y="24" font-size="11.1" font-weight="700" fill="#FFFFFF">3. 사내 Verdaccio 격리 (외주 협업 보안)</text>
    <text x="738" y="51" font-size="10.2" font-weight="700" fill="#991B1B">✕ 모노레포 원본(정산 로직·DB 스키마) 외부 비공개</text>
    <text x="738" y="74" font-size="10.0" fill="#334155">· 사내 Verdaccio에 api-sdk · 공통 UI · 공용 ESLint만 발행</text>
    <text x="738" y="95" font-size="10.0" fill="#334155">· 코어팀만 publish 허용, 외주사는 readonly 토큰만 발급</text>
    <text x="738" y="116" font-size="10.0" fill="#334155">· 외주 개발자도 원본 노출 없이 동일한 SDK 함수로 통신</text>
    <rect x="738" y="128" width="286" height="44" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="748" y="145" font-size="9.6" font-weight="700" fill="#0F172A">협업 품질 통일 &amp; 토큰 보호</text>
    <text x="748" y="161" font-size="9.3" fill="#475569">API 요청 양식 · 공용 ESLint · BuildKit --secret 주입</text>
  </svg>
</div>
`;

const BODUMCARE_LOCAL_DB_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>3개 물리 DB · 580개 프로시저 로컬 Docker 개발 환경 표준화</strong>
    <span>Prisma로 생성되지 않는 프로시저·계정 권한 충돌과 3개 물리 MariaDB 초기화를 컨테이너 기동 단계에서 일괄 자동화</span>
  </div>
  <svg viewBox="0 0 1040 152" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3개 물리 DB 및 프로시저 로컬 Docker 환경 표준화 구조도">
    <rect x="2" y="4" width="1036" height="144" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5" />
    <text x="18" y="27" font-size="11.3" font-weight="700" fill="#0F172A">기존 이틀 걸리던 수동 로컬 DB 구축 병목 → Docker 컨테이너 자동 초기화(db-init) 3단계로 표준화</text>

    <rect x="18" y="42" width="322" height="72" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
    <text x="30" y="60" font-size="10.2" font-weight="700" fill="#1E3A8A">1. 물리 MariaDB 3종 분리 생성 및 권한 구성</text>
    <text x="30" y="78" font-size="9.6" fill="#334155">· 운영(bodum) · 감사로그(bodum_log) · 재활(bodum_rehab)</text>
    <text x="30" y="95" font-size="9.6" fill="#334155">· 로컬 계정 다중 DB 접근 권한 및 문자셋 일괄 설정</text>

    <rect x="354" y="42" width="340" height="72" rx="6" fill="#EEF2FF" stroke="#A5B4FC" />
    <text x="366" y="60" font-size="10.2" font-weight="700" fill="#334687">2. 실서버 DEFINER 권한 정리 및 프로시저 주입</text>
    <text x="366" y="78" font-size="9.6" fill="#1E293B">· Prisma migrate로 생성 안 되는 580여 개 루틴 자동 반영</text>
    <text x="366" y="95" font-size="9.6" fill="#1E293B">· 실서버 전용 계정(DEFINER) 구문 정규화로 권한 오류 제거</text>

    <rect x="708" y="42" width="314" height="72" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
    <text x="720" y="60" font-size="10.2" font-weight="700" fill="#0F172A">3. 멀티 스키마 배포 및 가짜 테스트 시딩</text>
    <text x="720" y="78" font-size="9.6" fill="#334155">· Prisma 멀티 스키마 반영 및 api-sdk 타입 동기화</text>
    <text x="720" y="95" font-size="9.6" fill="#334155">· 실제 개인정보 없는 로컬 검증용 더미 데이터 시딩</text>

    <text x="18" y="133" font-size="9.8" font-weight="700" fill="#334155">효과: 대용량 수동 덤프 복원과 프로시저 권한 오류 해소 → 신규 합류 동료도 첫날 동일한 로컬 DB 환경에서 즉시 개발 착수</text>
  </svg>
</div>
`;

const BARAEM_ILGADA_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>일가다 — 바우처 급여 · 법정제수당 정산 파이프라인</strong>
    <span>42개 급여 조건 연쇄 영향도 &amp; 73개 산식 명세 확정 · 구/신규 단말기 원장 호환 · 노무 자문사 교차 검증</span>
  </div>
  <svg viewBox="0 0 1040 132" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="일가다 바우처 급여 및 법정제수당 시뮬레이션 파이프라인">
    <defs>
      <marker id="csIlgadaArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334687" />
      </marker>
    </defs>
    <rect x="2" y="6" width="242" height="120" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="2" y="6" width="242" height="25" rx="6" fill="#1E293B" />
    <text x="12" y="22" font-size="11" font-weight="700" fill="#FFFFFF">1. 바우처 원장 · 계획표 수집</text>
    <text x="12" y="47" font-size="10.1" fill="#334155">· 구양식 ↔ 신규 단말기 원장 호환 파싱</text>
    <text x="12" y="66" font-size="10.1" fill="#334155">· 국비 / 시도·시군구비 재원 분리 집계</text>
    <text x="12" y="85" font-size="10.1" fill="#334155">· 동일 일자 중복 제거(0일 왜곡 방지)</text>
    <text x="12" y="104" font-size="10.1" fill="#334155">· 과오반납 차감 · 유급휴일 계획표 연동</text>

    <line x1="244" y1="66" x2="266" y2="66" stroke="#334687" stroke-width="1.5" marker-end="url(#csIlgadaArr)" />

    <rect x="270" y="6" width="246" height="120" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="270" y="6" width="246" height="25" rx="6" fill="#1E293B" />
    <text x="280" y="22" font-size="11" font-weight="700" fill="#FFFFFF">2. 자정 · 야간 · 공휴일 시간 분리</text>
    <text x="280" y="47" font-size="10.1" fill="#334155">· 자정 경계(휴일 21시~익일 04시) 분리</text>
    <text x="280" y="66" font-size="10.1" fill="#334155">· 야간(22~06시 · 0.5배) 시간 분리 합산</text>
    <text x="280" y="85" font-size="10.1" fill="#334155">· 관공서 공휴일 휴일/평일 적용 분기</text>
    <text x="280" y="104" font-size="10.1" fill="#334155">· 유급휴일 계획표 ↔ 실제 출근 대조</text>

    <line x1="516" y1="66" x2="538" y2="66" stroke="#334687" stroke-width="1.5" marker-end="url(#csIlgadaArr)" />

    <rect x="542" y="6" width="248" height="120" rx="6" fill="#EEF2FF" stroke="#334687" stroke-width="1.5" />
    <rect x="542" y="6" width="248" height="25" rx="6" fill="#334687" />
    <text x="552" y="22" font-size="11" font-weight="700" fill="#FFFFFF">3. 바우처 vs 근로기준법 시뮬레이션</text>
    <text x="552" y="47" font-size="10.1" fill="#1E293B">· 바우처 지급합계(고정단가 / 비례율)</text>
    <text x="552" y="66" font-size="10.1" fill="#1E293B">· 연장·휴일·휴일연장(8h 초과)·야간 수당</text>
    <text x="552" y="85" font-size="10.1" fill="#1E293B">· 주휴(주5/6일·60/65h) · 1년 미만/이상 연차</text>
    <text x="552" y="104" font-size="10.1" font-weight="700" fill="#334687">→ 바우처 지급액 대비 법정제수당 차액 산출</text>

    <line x1="790" y1="66" x2="812" y2="66" stroke="#334687" stroke-width="1.5" marker-end="url(#csIlgadaArr)" />

    <rect x="816" y="6" width="222" height="120" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="816" y="6" width="222" height="25" rx="6" fill="#1E293B" />
    <text x="826" y="22" font-size="11" font-weight="700" fill="#FFFFFF">4. 공제 · 이체 · 사업주 수익 정산</text>
    <text x="826" y="47" font-size="10.1" fill="#334155">· 4대보험 · 갑근세/주민세 근로자 공제</text>
    <text x="826" y="66" font-size="10.1" fill="#334155">· 활동지원사별 차인지급액 · 이체 명세</text>
    <text x="826" y="85" font-size="10.1" fill="#334155">· 사업주 4대보험 · 퇴직적립금 · 반납분</text>
    <text x="826" y="104" font-size="10.1" fill="#334155">· 기관 사업수입 대비 차감 사업주 수익</text>
  </svg>
</div>
`;

const CASE_STUDIES = {
  papyrus: {
    kicker: "개인 프로젝트 · Java 21 · Spring Boot · Python(FastAPI) · Three.js (2025.12 ~ 진행 중)",
    title: "Papyrus — 시스템 설계서 및 핵심 구현 요약",
    summary:
      "구현 전 확정한 시스템 설계 명세(요구사항·ERD·테이블/API 정의서)와 연도별 지도·3D 흐름도, 가계도 연결선 정렬, 입력 보조 AI 검증을 정리했습니다.",
    links: [
      { label: "시스템 설계서 (4p PDF)", href: "/docs/taeyoung-papyrus-design-doc.pdf" },
      { label: "파피루스 6p 포트폴리오 PDF", href: "/docs/taeyoung-papyrus-portfolio.pdf" },
    ],
    tabs: [
      {
        id: "country-globe",
        badge: "01",
        label: "시스템 설계서 · 지도 · 3D 구현",
        items: [
          {
            tabLabel: "시스템 설계서 (ERD · API 명세)",
            svg: PAPYRUS_DESIGN_SPEC_SVG,
            caption: "<strong>구현 착수 전 작성한 시스템 설계 명세서 요약</strong> — 상단 <code>시스템 설계서 (4p PDF)</code>에서 요구사항 정의서·테이블/컬럼 정의서·API 및 테스트 명세 전문을 확인할 수 있습니다.",
            meta: "요구사항 정의 · 물리 ERD/테이블 정의서 · REST API 명세 · Flyway V1~V5",
            title: "사전 시스템 설계서 작성 후 단계별 개발",
            intro: "개인 프로젝트라도 바로 코드부터 작성하지 않고 요구사항 ID(REQ-*), 서버 역할 분리 구조, 물리 ERD·컬럼 제약조건, 공개/관리자 API 명세와 테스트 계획부터 문서로 먼저 확정한 뒤 구현했습니다.",
            points: [
              {
                title: "<code>Spring Boot</code> 메인 서버와 <code>Python(FastAPI)</code> AI 서버 역할 분리",
                desc: "관계형 데이터 무결성·트랜잭션·권한 검증은 <code>Java 21 · Spring Boot 3 · JPA</code>가 전담하고, 원문 정제·빈칸 스키마 조립·모델 전환은 <code>Python(FastAPI)</code> 보조 서버로 나누어 설계했습니다.",
              },
              {
                title: "물리 테이블 정의서 · API 경계 · <code>Flyway</code> 형상관리",
                desc: "기원전 음수 연도 인덱스, 직접 통치 기간 중복 차단 제약, 비로그인 조회(<code>/public/*</code>)와 관리자 편집·AI(<code>/admin/*</code>) 경로 분리 규격을 먼저 정의하고 <code>Flyway</code> 버전별로 반영했습니다.",
              },
            ],
          },
          {
            tabLabel: "연도별 영토 · 전선 자동 표시",
            img: "/shots/papyrus-reign-compare.webp",
            alt: "1918년 영토 및 교전·동맹선과 각국 정상 비교 화면",
            caption: "<strong>1918년 정세 지도와 각국 정상 비교 (클릭 시 확대)</strong> — 보유 기간과 사건·조약 기간에서 그해 영토와 전쟁(적색)·동맹(청색) 선을 자동 계산합니다.",
            meta: "Leaflet · GeoJSON 1회 저장 + 보유 기간 연결 · 사건/조약 기간 연동",
            title: "연도별 영토와 전쟁·동맹선 구현",
            intro: "현재 국경만 고정된 일반 지도 API로는 옛날 영토를 그릴 수 없고, 해마다 나라별 국경 좌표를 통째로 저장하면 데이터가 너무 커지고 맞닿은 국경선이 어긋났습니다.",
            points: [
              {
                title: "지역 모양 1회 저장 + 보유 기간 연결",
                desc: "경계가 잘 바뀌지 않는 지역 모양(<code>GeoJSON</code>)은 한 번만 저장해 두고 ‘몇 년~몇 년에 어느 나라 땅이었는지’ 기간만 관리해 선택한 해의 국가 색상을 입혔습니다.",
              },
              {
                title: "사건·조약 기간에서 전쟁·동맹선 자동 계산",
                desc: "지도용 선을 따로 입력하면 나중에 사건·조약 날짜를 고쳤을 때 본문과 지도가 달라져서, 등록된 사건 참여 기간과 조약 발효 기간을 그대로 읽어 두 수도 사이 곡선을 그렸습니다.",
              },
            ],
          },
          {
            tabLabel: "▶ 3D 전투 흐름도 (겹침 해소)",
            videoWebm: "/shots/papyrus-spacetime-loop.webm",
            videoMp4: "/shots/papyrus-spacetime-loop.mp4",
            poster: "/shots/papyrus-spacetime-cube.webp",
            caption: "<strong>Three.js 3D 전투 흐름도 (실제 동작)</strong> — 바닥 지도 위에 발생 시점 높이로 전투를 쌓아 한곳에 겹치던 교전 순서를 구분합니다.",
            meta: "Three.js · 바닥 지도 + 발생 시점 높이 · 입체/지도/연표 시점 전환",
            title: "반복 전투 겹침을 높이로 푼 3D 흐름도",
            intro: "평면 지도에서는 같은 도시나 해협에서 여러 달 동안 주고받은 전투 표시가 한 자리에 겹쳐 앞뒤 순서를 알기 어려웠습니다.",
            points: [
              {
                title: "바닥 지도 + 세로 시간 높이 배치와 시점 전환",
                desc: "<code>Three.js</code> 바닥(<code>X, Z</code>)에는 지도를, 세로 높이(<code>Y</code>)에는 발생 시점을 놓아 전투 순서를 위로 쌓고, 카메라를 전환해 한 화면에서 <code>입체 · 평면 지도 · 시간순 연표</code>를 오갈 수 있게 만들었습니다.",
              },
              {
                title: "단기전·장기전 높이 비율 조정",
                desc: "며칠 동안 집중된 전투와 수년짜리 장기전 모두 기둥이 화면 밖으로 치솟거나 바닥에 붙지 않도록 전체 기간 대비 높이 비율을 맞췄습니다.",
              },
            ],
          },
          {
            tabLabel: "▶ 3D 지구본 직접 구현",
            videoWebm: "/shots/papyrus-globe-loop.webm",
            videoMp4: "/shots/papyrus-globe-loop.mp4",
            poster: "/shots/papyrus-globe.webp",
            caption: "<strong>외부 지도 엔진 없이 구현한 3D 지구본 (실제 동작)</strong> — <code>&lt;canvas&gt;</code> 대륙 이미지와 공중 곡선, 뒷면 글자 숨기기를 직접 구현했습니다.",
            meta: "Three.js · d3-geo · HTML Canvas",
            title: "외부 지도 엔진 없는 Three.js 지구본",
            intro: "무거운 상용 3D 지도 엔진이나 정해진 점·선만 지원하는 위젯 대신, 이 포트폴리오를 만들며 익힌 Three.js로 직접 구현했습니다.",
            points: [
              {
                title: "<code>&lt;canvas&gt;</code> 대륙 이미지와 지구를 뚫지 않는 곡선",
                desc: "대륙 <code>GeoJSON</code>을 <code>&lt;canvas&gt;</code>에 그려 구체에 입히고, 두 지점을 직선으로 이으면 구 안쪽을 파고들기 때문에 거리가 멀수록 가운데를 더 높게 띄운 3D 곡선으로 연결했습니다.",
              },
              {
                title: "지구 반대편 글자 숨기기와 같은 수도 사건 펼치기",
                desc: "돌릴 때 뒷면 글자까지 비치지 않도록 카메라 앞쪽에 있는 사건만 골라 띄우고, 수도 한 좌표에 여러 사건이 몰리면 기둥이 겹치지 않게 둘러 펼쳐 놓았습니다.",
              },
            ],
          },
        ],
      },
      {
        id: "genealogy",
        badge: "02",
        label: "가계도 연결선 정렬 · 촌수 계산",
        items: [
          {
            tabLabel: "다중 배우자 가계도 & 촌수 계산",
            img: "/shots/papyrus-genealogy-multi.webp",
            alt: "다중 배우자 및 기혼 자녀 가계도 연결선 정렬 화면",
            caption: "<strong>다중 배우자·기혼 자녀 가계도 (클릭 시 확대)</strong> — HTML 카드 칸과 같은 픽셀 넓이를 쓰는 SVG <code>&lt;path&gt;</code> 선으로 어긋남 없이 이었습니다.",
            meta: "React Flexbox + 픽셀 공유 SVG <path> · MySQL 세대 묶음 조회",
            title: "가계도 연결선 정렬과 혈연·입양 촌수 계산",
            intro: "일반 트리 라이브러리는 ‘부모 1명 → 자식 여러 명’만 지원해 재혼 배우자·사위/며느리 칸·이복형제가 섞이면 선이 카드 밖으로 틀어져 직접 그렸습니다.",
            points: [
              {
                title: "카드 칸과 SVG 선의 픽셀 넓이 공유 및 분기 처리",
                desc: "아래 손자녀 수까지 합산한 칸별 픽셀(<code>px</code>) 넓이를 HTML 컬럼과 SVG 선 좌표가 똑같이 쓰게 맞추고, 여러 배우자는 ‘ㄷ’자 선으로, 기혼 자녀 칸은 사위·며느리 위로 선이 넘어가지 않게 친자녀 중심까지만 그었으며 친형제(실선)와 이복형제(점선) 높이도 나눴습니다.",
              },
              {
                title: "세대별 묶음 조회와 복합 촌수 계산",
                desc: "별도 그래프 DB 없이 MySQL에서 한 세대 인물 ID들을 묶어 조회(최대 6번)해 빠르게 불러오고, 친손자이면서 양자로 입양된 경우 <code>‘손자 · 양손자 · 2촌’</code>을 함께 계산해 표시합니다.",
              },
            ],
          },
        ],
      },
      {
        id: "ai-verify",
        badge: "03",
        label: "입력 보조 AI — 기존 글 보호 · 검증",
        items: [
          {
            tabLabel: "빈칸만 채우기 (기존 작성 글 보호)",
            img: "/shots/papyrus-gap-fill.webp",
            alt: "이미 작성한 칸은 제외하고 비어 있는 칸만 채우는 화면",
            caption: "<strong>빈칸만 채우기 실행 화면 (클릭 시 확대)</strong> — 이미 글이 적힌 칸은 요청에서 빼서 사람이 써 둔 제목·개요가 덮어써지지 않게 막습니다.",
            meta: "Python(FastAPI) · Spring Boot · 빈 항목만 요청 · 되돌리기",
            title: "빈칸만 채우기 (기존 작성 글 보호)",
            intro: "문서를 절반쯤 직접 쓴 뒤 빈칸만 AI로 채울 때, 프롬프트로만 ‘기존 글은 고치지 말라’고 하면 써 둔 문장까지 마음대로 고쳐 쓰는 문제가 있었습니다.",
            points: [
              {
                title: "이미 작성된 칸은 요청 항목에서 제외",
                desc: "호출 전에 현재 입력 폼에서 글이 적혀 있는 칸은 AI에게 보내는 응답 항목에서 아예 빼 버리고 비어 있는 칸만 채워 받도록 막아 덮어쓰기를 차단했습니다.",
              },
              {
                title: "확인 후 반영과 1클릭 되돌리기",
                desc: "채워진 값을 DB에 바로 저장하지 않고 화면에서 확인한 뒤 필요하면 버튼 하나로 되돌릴 수 있게 만들었습니다.",
              },
            ],
          },
          {
            tabLabel: "동명이인 구분 & 등록 사건 내 원인 추천",
            img: "/shots/papyrus-event-form.webp",
            alt: "동명이인 확인 배너 및 외래키 연결 검증 화면",
            caption: "<strong>초안 연결 검증 및 동명이인 분리 배너 (클릭 시 확대)</strong> — 연도가 맞는 단일 데이터만 잇고 동명이인은 상단 확인 목록으로 뺍니다.",
            meta: "Spring Boot · Python · 연도 대조 검증 · DB 실존 사건 후보 제한",
            title: "동명이인 구분과 등록된 사건 내 원인 추천",
            intro: "기사에서 뽑은 인물·국가·원인 사건을 이름 글자만 믿고 연결했더니 동명이인에 잘못 붙거나 우리 DB에 없는 사건 이름을 지어내 링크가 깨졌습니다.",
            points: [
              {
                title: "연도 대조를 통한 동명이인·시대별 국가 분리",
                desc: "외래어 표기 차이는 잡아 주되 짧은 3글자 한국 이름이 한 글자 비슷하다고 묶이지 않게 막았고, 사건 연도와 인물 활동 시기·국가 존속 기간을 대조해 헷갈리는 후보는 상단 확인 배너로 빼서 직접 고르게 했습니다.",
              },
              {
                title: "DB에 실제 등록된 사건 안에서만 원인 추천",
                desc: "원인 사건을 자유롭게 지어내지 못하도록, 서버가 먼저 DB에서 시기와 국가가 겹치는 실제 사건 목록을 뽑아 전달하고 그 안에서만 고르게 바꿨습니다.",
              },
            ],
          },
        ],
      },
      {
        id: "ai-system",
        badge: "04",
        label: "AI 대기 중 DB 연결 분리 · 보안",
        items: [
          {
            tabLabel: "DB 연결 분리 시퀀스 · 테스트 검증",
            svg: PAPYRUS_TX_SEQ_SVG,
            caption: "<strong>외부 AI 호출 DB 트랜잭션 분리 시퀀스 및 JUnit 5 검증 항목</strong> — 긴 외부 응답 대기 중 DB 커넥션을 즉시 반납하고 예외 시나리오를 자동 테스트로 검증합니다.",
            meta: "DB 트랜잭션 분리 · 429 예비 모델 전환 · 조회/편집 API 분리 · JUnit 5",
            title: "AI 대기 중 DB 연결 분리 · 예비 모델 전환과 보안",
            intro: "10~25초 걸리는 AI 호출을 @Transactional 안에 그대로 두면 응답을 기다리는 내내 DB 커넥션을 붙잡아 일반 화면 조회까지 멈출 수 있었습니다.",
            points: [
              {
                title: "DB 연결 분리와 한도 초과 시 예비 모델 자동 전환",
                desc: "사전 조회 → 트랜잭션 밖 외부 AI 호출 → 검증 후 반영으로 나누어 대기 중엔 DB 커넥션을 바로 반납하게 했고, 하루 한도 초과(<code>429</code>)나 지연 시 자동으로 다음 예비 모델로 넘어가며 모두 실패하면 수동 폼으로 이어지게 했습니다.",
              },
              {
                title: "외부 요금 남용 차단과 <code>JUnit 5</code> 시나리오 검증",
                desc: "비로그인 조회 경로와 관리자 편집·AI 호출 경로를 나누어 외부 임의 호출로 요금이 빠져나가지 않게 막았고, 영토 중복 차단·기존 글 보존·동명이인 분리·<code>429</code> 전환을 <code>JUnit 5</code> 테스트 명세로 검증했습니다.",
              },
            ],
          },
        ],
      },
    ],
  },

  bodumcare: {
    kicker: "실무 프로젝트 · ㈜엠게임 개발팀 대리 (2023.04 ~ 2025.11 · 2년 8개월)",
    title: "보듬케어 — 장기요양 통합 운영 SaaS",
    summary:
      "변경 이력 없이 DB 프로시저에 묶여 있던 PHP + React 단일 웹을 운영 중단 없이 NestJS · 통합 SDK · Nx · K8s로 옮긴 기록입니다.",
    links: [
      { label: "보듬케어 10p 포트폴리오 PDF", href: "/docs/taeyoung-bodumcare-portfolio.pdf" },
      { label: "서비스 사이트", href: "https://www.bodumcare.com" },
    ],
    tabs: [
      {
        id: "roadmap",
        badge: "01",
        label: "DB 프로시저 관리 → NestJS 전환",
        items: [
          {
            tabLabel: "프로시저 3단계 전환 과정",
            svg: BODUMCARE_PROC_SVG,
            caption: "<strong>DB 프로시저 버전 관리부터 서버 코드 전환까지의 3단계</strong> — Git 밖 프로시저를 코드 파일로 먼저 끌어낸 뒤 <code>Prisma · Kysely</code>로 옮겼습니다.",
            meta: "Git 단일 루틴 파일(2.8만 줄) · mysqldump Diff · Prisma · Kysely",
            title: "DB 프로시저 버전 관리와 서버 전환",
            intro: "합류 당시 PHP 서버는 5자리 코드로 DB 안의 프로시저·함수 580여 개를 실행하는 구조라, 무슨 로직이 있는지와 변경 이력을 아무도 알 수 없었습니다.",
            points: [
              {
                title: "단일 코드 파일(<code>2.8만 줄</code>) 추출과 화면 연결표 구축",
                desc: "DB 툴로 바로 덮어써 장애가 나도 되돌릴 수 없던 프로시저들을 Git 단일 파일과 반영 스크립트로 끌어내 리뷰·롤백·실서버 Diff를 만들고, <code>화면 ↔ 호출코드 ↔ 프로시저명</code> 명세표로 수정 전 영향 범위부터 확인했습니다.",
              },
              {
                title: "<code>NestJS · Prisma · Kysely</code> 단계 이관",
                desc: "단일 파일 동시 수정 충돌과 SQL 문자열 오타 한계를 풀기 위해 <code>/api/v2</code>로 <code>NestJS</code>를 붙여, 일반 스키마·CRUD는 <code>Prisma</code>로, 복잡한 다중 조인·집계는 <code>.prisma</code> 타입을 받아 쓰는 <code>Kysely</code> 코드와 테스트로 옮겼습니다.",
              },
            ],
          },
          {
            tabLabel: "무중단 전환 후 전체 아키텍처",
            svg: BODUMCARE_ARCH_SVG,
            caption: "<strong>전환 후 멀티 앱 · 사내 Verdaccio · 물리 DB 3종 분리 · K8s 무중단 아키텍처</strong>",
            meta: "/api/v2 경로 분기 · 요양·회계 NestJS 서버 · MariaDB 3개 물리 DB 분리",
            title: "/api/v2 경로 분기와 물리 DB 3종 분리",
            intro: "전국 요양기관이 매일 출결·돌봄 기록과 청구를 처리하는 서비스라 개발을 멈추고 처음부터 다시 짜는 방식은 선택할 수 없었습니다.",
            points: [
              {
                title: "PHP · <code>NestJS</code> 공존 기반 무중단 전환",
                desc: "앞단 라우팅에서 <code>/api/v2/*</code> 요청만 새 <code>NestJS</code> 서버로 보내도록 길을 터 두고, 모바일 확장이 급하거나 수정이 잦은 등·하원 출결(송영)·공단 청구·회계 도메인부터 순차적으로 옮겨 기존 센터 업무가 끊기지 않게 했습니다.",
              },
              {
                title: "운영 · 감사로그 · 재활 기기 물리 DB 분리",
                desc: "요양·청구·회계 메인 DB에 대용량 접근 로그와 외부 재활 기기 데이터까지 한데 섞이지 않도록 메인 운영 DB, 90일 보관 감사로그 전용 DB, 인지·보행 재활 기기 전용 DB 3개로 나누고 멀티 스키마 타입을 연결했습니다.",
              },
            ],
          },
        ],
      },
      {
        id: "nx-docker-pki",
        badge: "02",
        label: "통합 통신 SDK · Nx 모노레포 · 외주 배포",
        items: [
          {
            tabLabel: "통신 SDK 통일과 Nx 모노레포",
            svg: BODUMCARE_SDK_NX_SVG,
            caption: "<strong>서버 API 작성 → 통신 SDK 자동 생성 → Nx 연쇄 검증 구조</strong> — 프론트마다 <code>axios/fetch</code>를 따로 짜지 않고 SDK 함수 하나로 통신합니다.",
            meta: "@bodumcare/api-sdk (Nestia) · Nx 20 모노레포 (연쇄 타입 검증 · 선별 빌드)",
            title: "통합 API SDK와 Nx 모노레포",
            intro: "웹(Webpack·Next·Vite)과 모바일(React Native) 앱이 늘어나면서 앱마다 axios/fetch 호출과 URL·응답 타입을 각자 짜다 보니 스펙이 조금만 바뀌어도 런타임 오류가 반복됐습니다.",
            points: [
              {
                title: "컨트롤러 기반 통신 SDK 자동 생성",
                desc: "<code>NestJS</code> 컨트롤러를 작성하면 타입뿐 아니라 실제 호출 함수까지 자동 생성되는 <code>@bodumcare/api-sdk</code>를 도입해, 프론트 개발자는 별도 통신 기술을 신경 쓸 필요 없이 SDK 함수 호출만으로 개발하게 통일했습니다.",
              },
              {
                title: "<code>Nx 20</code> 모노레포 연쇄 타입 검증과 선별 빌드",
                desc: "서버와 10개 웹·앱을 <code>Nx</code> 의존성 그래프로 묶자 <strong>백엔드 수정 → SDK 자동 재생성 → 이를 쓰는 모든 앱의 타입 깨짐 여부 확인</strong>이 배포 전에 한 번에 돌았고, 변경 영향이 있는 앱만 골라 빌드할 수 있게 됐습니다.",
              },
            ],
          },
          {
            tabLabel: "3개 DB · 프로시저 로컬 Docker 표준화",
            svg: BODUMCARE_LOCAL_DB_SVG,
            caption: "<strong>3개 물리 DB · 580개 프로시저 로컬 Docker 초기화 구조</strong> — 프로시저 계정 권한 충돌과 다중 DB 수동 구축을 컨테이너 초기화 스크립트로 자동화했습니다.",
            meta: "Docker Compose 3개 물리 DB 자동 구성 · 프로시저 DEFINER 정리 · 더미 데이터 시딩",
            title: "3개 물리 DB · 프로시저 로컬 환경 표준화",
            intro: "신규 동료가 로컬 개발 환경을 꾸릴 때 Prisma로 생성되지 않는 580여 개 DB 프로시저와 물리 DB 3개 수동 구성 때문에 이틀씩 걸리던 문제를 해결한 작업입니다.",
            points: [
              {
                title: "프로시저 계정 권한 충돌 해소와 자동 주입",
                desc: "운영 DB에서 뽑은 프로시저에 실서버 전용 계정(<code>DEFINER</code>)이 박혀 있어 로컬 DB에 그대로 넣으면 실행 권한 오류가 났습니다. Docker 기동 시 물리 DB 3개 생성과 계정 구문 정리, 프로시저 주입이 순서대로 자동 실행되게 표준화했습니다.",
              },
              {
                title: "개인정보 없는 로컬 시딩과 당일 개발 착수",
                desc: "실제 고객 개인정보가 섞인 운영 덤프를 로컬에 복사해 쓰지 않도록 검증용 가짜 데이터 시딩 스크립트를 분리해, 새로 합류한 동료도 첫날 바로 동일한 로컬 환경에서 개발을 시작할 수 있게 맞췄습니다.",
              },
            ],
          },
          {
            tabLabel: "외주 코드 보호용 사내 Verdaccio",
            img: "/shots/bodum-monorepo-tree.webp",
            alt: "Nx 단일 모노레포 및 외주 배포용 패키지 분리 구조",
            caption: "<strong>Nx 모노레포 및 외주 배포용 패키지 분리 구조 (클릭 시 확대)</strong> — 핵심 소스는 닫아 두고 외주 협업에 필요한 패키지만 골라 발행합니다.",
            meta: "사내 Verdaccio 레지스트리 · 스코프별 ACL (readonly) · 공용 ESLint · API 요청서",
            title: "외주 협업을 위한 사내 Verdaccio",
            intro: "외주 개발사와 모바일·화면 작업을 함께할 때 핵심 정산 로직과 3개 DB 스키마가 들어 있는 모노레포 전체 소스를 열어 줄 수 없어 구축한 패키지 분리 구조입니다.",
            points: [
              {
                title: "SDK · 공통 모듈 읽기 전용(<code>readonly</code>) 배포",
                desc: "사내 프라이빗 패키지 저장소를 띄워 코어팀만 발행(<code>publish</code>) 권한을 갖고 외주사에는 읽기 전용 토큰만 발급했습니다. 덕분에 외주 개발자도 백엔드 원본을 보지 않고 사내와 똑같이 <code>@bodumcare/api-sdk</code> 함수로 안전하게 개발했습니다.",
              },
              {
                title: "API 요청 양식과 공용 린트 적용",
                desc: "메신저로 구두 요청하던 관행을 저장소 내 API 요청 마크다운 양식과 짧은 기획 확인 회의로 바꾸고, 코딩 규칙도 공용 ESLint 패키지로 배포해 사내·외주 코드 스타일을 맞췄습니다.",
              },
            ],
          },
        ],
      },
      {
        id: "backend-nhis",
        badge: "03",
        label: "독립 인증 · 재활 기기 DB · 청구 금액 검증",
        items: [
          {
            tabLabel: "앱별 독립 인증 · 재활 기기 연동",
            img: "/shots/bodum-mobile-suite.webp",
            alt: "보듬케어 현장 직원 및 보호자 모바일 앱 3종 화면",
            caption: "<strong>현장 직원 · 보호자 · 보행 재활 모바일 앱 (클릭 시 확대)</strong> — 앱별 독립 JWT와 단일 SDK로 센터 웹 ERP 및 재활 기기 DB와 연동됩니다.",
            meta: "NestJS · 서비스별 독립 JWT · 계정별 메뉴 권한 검증 · 멀티 물리 DB",
            title: "서비스별 독립 인증과 재활 기기 DB 연동",
            intro: "기존 PHP 파일 세션은 센터 PC 웹 도메인 하나에서만 동작해 모바일 앱과 외부 기기 확장이 막혀 있었습니다. 서비스별 독립 로그인과 외부 기기 DB 연동을 새로 짰습니다.",
            points: [
              {
                title: "4개 서비스 독립 JWT와 메뉴 권한 검증",
                desc: "보호자 앱·스마트 재활 기기·세무대행 웹·관리자 웹별로 로그인 토큰과 갱신 방식을 따로 분리하고, 세무대행 웹은 계정마다 허용된 메뉴 권한을 서버에서 매 요청마다 확인해 권한 없는 API 호출을 차단했습니다.",
              },
              {
                title: "측정 키오스크 · 재활 기기 물리 DB 연동",
                desc: "외부 혈압·체온 키오스크와 스마트 인지 재활 기기, 보행 근력 평가 기기 전용 물리 DB를 센터 메인 DB 어르신 계정과 매핑해, 기기에서 잰 데이터가 간호 일지와 보호자 앱 건강 리포트에 바로 이어지게 연결했습니다.",
              },
            ],
          },
          {
            tabLabel: "건보공단 엑셀 4종 양방향 연동",
            img: "/shots/bodum-nhis-sync.webp",
            alt: "국민건강보험공단 장기요양 업무포털 계약자 엑셀 연동 안내 화면",
            caption: "<strong>건보공단 장기요양 포털 4종 엑셀 양방향 연동 (클릭 시 확대)</strong> — 오픈 API가 없는 공단 포털의 구·신양식 엑셀을 자동 판별해 동기화합니다.",
            meta: "건보공단 4대 서식 파서·생성기 · 등·하원 단건 승하차 PATCH · 이중 자필 전자동의서",
            title: "건보공단 엑셀 4종 양방향 연동",
            intro: "국민건강보험공단 장기요양 업무포털은 외부 연동 API를 제공하지 않아 사회복지사가 공단과 ERP 양쪽에 똑같은 일정과 수급자 정보를 두 번 입력하던 문제를 푼 기능입니다.",
            points: [
              {
                title: "구·신양식 자동 판별과 4종 서식 동기화",
                desc: "공단 포털의 계약자·청구상세·급여계획·근무일정표 엑셀 양식이 개편될 때도 헤더 구성을 보고 구/신양식을 자동 구분해 읽고, 센터 일정도 공단 업로드용 파일로 바로 내보내게 구현했습니다.",
              },
              {
                title: "차량 승하차 단건 API 분리와 전자동의서",
                desc: "어르신 등·하원 차량 동승 직원이 동시에 승하차를 누를 때 전체 배열이 덮어써지던 문제를 단건 <code>PATCH</code> API로 쪼개 보호자 알림과 이었고, 종이로 받던 개인정보 동의서는 직원 앱에서 수급자·보호자 이중 서명을 받아 보관하게 바꿨습니다.",
              },
            ],
          },
          {
            tabLabel: "실제 센터 데이터 청구 금액 검증",
            img: "/shots/bodum-suga-notice.webp",
            alt: "장기요양보험 등급·시간별 급여수가 및 월 한도액 초과 본인부담 기준 화면",
            caption: "<strong>장기요양 고시 수가·한도초과 및 청구 검증 (클릭 시 확대)</strong> — 실제 운영 센터의 다양한 수급자 케이스를 자동 테스트로 묶어 매 배포마다 대조합니다.",
            meta: "NestJS · 장기요양 고시 수가·한도초과 계산 · CI 통합 테스트",
            title: "장기요양 수가 계산과 청구 금액 검증",
            intro: "장기요양 본인부담금은 등급·시간별 고시 수가에 감경 비율, 기초수급 여부, 월 한도액 초과분 100% 부담까지 얽혀 있어, 10원만 틀려도 센터 수납 사고로 이어집니다.",
            points: [
              {
                title: "실제 센터 데이터 기반 통합 테스트",
                desc: "등급·감경·기초수급·등급외·한도 초과가 섞인 실제 센터 케이스들을 통합 테스트로 만들고 기존 청구 결과와 전수 비교해, 서식이나 규칙을 고칠 때마다 CI에서 금액이 맞는지 자동 검사했습니다.",
              },
              {
                title: "공단 새 양식 기관 지원금 분리 검증",
                desc: "기존 청구 결과와 전수 비교하는 테스트 덕분에, 공단 신양식에 새로 들어간 기관 지원금(<code>이동서비스비·방역지원금</code>)을 어르신 본인부담금과 따로 계산해야 하는 규칙을 출시 전에 확인해 반영했습니다.",
              },
            ],
          },
        ],
      },
      {
        id: "cicd-k8s",
        badge: "04",
        label: "K8s 무중단 배포 · 법정 PDF · 보안",
        items: [
          {
            tabLabel: "목요일 90분 점검 없앤 무중단 배포",
            img: "/shots/bodum-deploy-before.webp",
            alt: "개편 전 수동 배포 매뉴얼 문서",
            caption: "<strong>개편 전 주간 90분 점검·수동 배포 매뉴얼 (클릭 시 확대)</strong> — 수동 파일 비교와 서버 중지 빌드를 Jenkins · Kubernetes 자동 배포로 바꿨습니다.",
            meta: "Jenkins 동적 빌드 파드 · BuildKit --secret · K8s RollingUpdate & CronJob",
            title: "Jenkins · Kubernetes 무중단 배포",
            intro: "합류 초기에는 매주 목요일 90분간 점검을 걸고 변경 파일을 눈으로 비교해 FTP로 올린 뒤 실서버를 멈추고 빌드하느라 배포에 하루가 걸렸습니다.",
            points: [
              {
                title: "동적 빌드 파드 · 선행 DB 마이그레이션 · 토큰 보호",
                desc: "빌드할 때만 띄우는 임시 K8s 파드에서 변경된 앱과 청구 금액 비교 테스트를 통과한 코드만 이미지를 만들고, 사내 <code>Verdaccio</code> 토큰은 완성된 이미지 안에 남지 않게 빌드 시점에만 일회성 비밀값(<code>--secret</code>)으로 주입했습니다. DB 스키마 변경은 단독 Job으로 먼저 실행하고 실패 시 자동 롤백되게 묶었습니다.",
              },
              {
                title: "롤아웃 <code>502</code> 방지와 <code>CronJob</code> 배치 분리",
                desc: "파드 종료 시 간헐적 <code>502</code>가 나던 문제를 새 파드 준비 확인 후 이전 파드에 종료 대기 시간과 Nest 정상 종료 처리를 두어 잡고, 파드 확장(2~6개) 시 스케줄러가 중복 실행되지 않게 배치를 독립 K8s <code>CronJob</code>으로 분리했습니다.",
              },
            ],
          },
          {
            tabLabel: "7개월간 배포마다 줄인 타입·린트 오류",
            img: "/shots/bodum-static-log.webp",
            alt: "7개월간 매 배포마다 기록한 정적 분석 타입·린트 에러 감축 로그",
            caption: "<strong>7개월(125회 배포) 정적 분석 감축 기록표 (클릭 시 확대)</strong> — 기능 개발을 멈추지 않고 매 배포마다 타입·린트 에러 약 1,700건을 줄여 나갔습니다.",
            meta: "TypeScript 엄격화 · 공용 ESLint 규칙 · 2024.12 ~ 2025.07 (125회 배포 추적)",
            title: "7개월간의 TypeScript · 린트 정비",
            intro: "오래된 JS 기반 React 코드에 TypeScript와 엄격한 린트 규칙을 적용하자 약 1,700건의 오류가 한꺼번에 드러났고, 이를 현실적으로 갚아 나간 기록입니다.",
            points: [
              {
                title: "125회 배포 추적을 통한 1,700건 오류 감축",
                desc: "신규 기능 일정이 계속 도는 상황에서 올스톱 리팩터링은 불가능해, 배포할 때마다 남은 타입·린트 오류 수를 문서에 기록하며 건드리는 도메인부터 꾸준히 줄여 7개월 만에 타입 에러 약 1,000건과 린트 에러 700여 건을 정리했습니다.",
              },
              {
                title: "런타임 오류 사전 차단과 공용 린트 정착",
                desc: "잘못된 값 참조로 운영 중 화면이 멈추던 오류를 빌드 단계에서 미리 잡게 바꿨고, <code>info·data</code> 같은 모호한 변수명이나 배열·객체 원본을 직접 수정하는 코드를 공용 린트 규칙으로 막아 재발을 줄였습니다.",
              },
            ],
          },
          {
            tabLabel: "웹 빌드 병목 측정과 번들 분할",
            img: "/shots/bodum-bundle-after.webp",
            alt: "지연 로딩 분할 후 번들 트리맵",
            caption: "<strong>지연 로딩 분리 후 번들 트리맵 (클릭 시 확대)</strong> — 로더별 소요 시간을 측정해 외부 패키지 재변환을 막고 무거운 엑셀 모듈을 분리했습니다.",
            meta: "SpeedMeasurePlugin · babel-loader 범위 조정 · xlsx/jszip & 라우트 지연 로딩",
            title: "웹 빌드 속도 개선과 번들 분할",
            intro: "기존 센터 웹(Webpack) 빌드가 100초 가까이 걸리고 초기 파일 하나가 지나치게 커서, 어디서 시간이 새는지 먼저 측정한 뒤 손본 작업입니다.",
            points: [
              {
                title: "외부 패키지 중복 변환(70초) 제거",
                desc: "로더별 시간을 찍어 보니 <code>babel-loader</code>가 이미 빌드된 외부 <code>node_modules</code>까지 다시 변환하느라 약 70초를 쓰고 있었습니다. 변환 대상을 정리하고 <code>@mui</code> 트리셰이킹을 맞춰 빌드 지연을 걷어냈습니다.",
              },
              {
                title: "대용량 엑셀 모듈 · 라우트 지연 로딩",
                desc: "모든 화면 첫 진입에 함께 딸려 오던 대용량 엑셀·압축 모듈(<code>xlsx · jszip</code>)과 하위 메뉴 라우트를 실제로 쓰는 시점에 불러오도록 쪼개 초기 로딩 부담을 줄였습니다.",
              },
            ],
          },
          {
            tabLabel: "법정 서식 PDF 개선 · 개인정보 보호",
            img: "/shots/bodum-vector-pdf.webp",
            alt: "법정 서식 벡터 PDF 출력물",
            caption: "<strong>벡터 PDF로 옮긴 법정 서식 출력물 (클릭 시 확대)</strong> — 직인·표 경계가 밀리지 않고 좀비 프로세스 없이 일괄 출력됩니다.",
            meta: "Next.js @react-pdf/renderer · AES-256-GCM · 서버 암호화 쿠키(iron-session) · ULID + 429 잠금",
            title: "법정 서식 벡터 PDF 전환과 개인정보 보호",
            intro: "구형 PHP에서 40여 종 문서를 가상 화면(wkhtmltopdf)으로 찍어내며 생기던 좀비 프로세스와 직인 밀림을 고치고, 의료·급여 개인정보 보호를 강화한 작업입니다.",
            points: [
              {
                title: "핵심 법정 서식 20종 벡터 PDF 전환",
                desc: "전체 문서를 한꺼번에 바꾸지 않고 출력 빈도가 높고 양식 규격에 민감한 법정 별지·급여명세서·인건비 비율 증명서 20종부터 <code>@react-pdf/renderer</code>로 표와 직인을 직접 그리는 방식으로 옮기고, 여러 명 치를 한 번에 뽑을 때도 메모리가 넘치지 않게 나누어 생성하도록 개선했습니다.",
              },
              {
                title: "주민번호 암호화와 비로그인 명세서 보호",
                desc: "주민번호는 <code>AES-256-GCM</code> 암호화와 조회 기본 마스킹을 걸고, 관리자 토큰은 브라우저에 노출되지 않는 서버 암호화 쿠키에 보관했으며 비로그인 알림톡 급여명세서 링크는 추측할 수 없는 26자리 난수 주소와 생년월일 5회 오류 잠금을 적용했습니다.",
              },
            ],
          },
        ],
      },
    ],
  },

  "bodumcare-biz": {
    kicker: "실무 프로젝트 · ㈜엠게임 단독 풀스택 구축 (2025.02 ~ 2025.11)",
    title: "보듬케어 비즈 — 사회복지 회계·세무 플랫폼",
    summary:
      "회계·원천세·4대보험 서버와 세무대행 웹, Java·Tomcat 공동인증서 서버, 보건복지부 W4C 27개 공식 인증을 단독 구축한 요약입니다.",
    links: [
      { label: "보듬케어 10p 포트폴리오 PDF", href: "/docs/taeyoung-bodumcare-portfolio.pdf" },
      { label: "서비스 사이트", href: "https://www.bodumcare.com" },
    ],
    tabs: [
      {
        id: "biz-platform",
        badge: "01",
        label: "기관·세무대행 플랫폼 & 바로빌 연동",
        items: [
          {
            tabLabel: "비즈 통합 대시보드 · 단독 구축",
            img: "/shots/bodum-biz-dashboard.webp",
            alt: "보듬케어 비즈 통합 대시보드 화면",
            caption: "<strong>보듬케어 비즈 통합 대시보드 (클릭 시 확대)</strong> — 인건비 의무 지출비율, W4C 회계 전송, 원천세·4대보험 신고 현황을 한곳에서 다룹니다.",
            meta: "NestJS · Prisma · React 19 · @biz/api-sdk",
            title: "사회복지 회계 · 세무대행 플랫폼 구축",
            intro: "기존 서비스는 돌봄 기록과 공단 청구만 다루고 기관 회계·급여·세무 신고는 엑셀이나 외부 프로그램으로 따로 처리해야 해서, 이를 한곳에서 끝내도록 새로 단독 구축한 플랫폼입니다.",
            points: [
              {
                title: "회계·세무 백엔드와 세무대행 웹 단독 구축",
                desc: "초기 화면 시안 이후 사내 개발을 전담해 예결산·결의서·원천세·연말정산·4대보험(취득·상실·보수총액) 백엔드 서버와 여러 요양기관을 한꺼번에 맡아 기장하는 세무대행 파트너 웹을 직접 구축했습니다.",
              },
              {
                title: "<code>@biz/api-sdk</code> 기반 서버·화면 타입 연동",
                desc: "복잡한 세무·회계 입력 폼에서 필드 오차가 나지 않도록 서버 DTO에서 자동 생성한 <code>@biz/api-sdk</code>를 사내 <code>Verdaccio</code>와 연결해 프론트와 백엔드 계약을 하나로 맞췄습니다.",
              },
            ],
          },
          {
            tabLabel: "사회복지 계정과목 · 바로빌 전환",
            img: "/shots/bodumcare-biz.webp",
            alt: "관·항·목·세목 사회복지 계정과목 설정 화면",
            caption: "<strong>사회복지 회계 계정과목 설정 (클릭 시 확대)</strong> — <code>관 → 항 → 목 → 세목</code> 체계에서 9자리 계정코드가 조합됩니다.",
            meta: "사회복지 재무회계 규칙 · 바로빌 SOAP 3종 (계좌 · 세금계산서 · 현금영수증)",
            title: "사회복지 계정과목과 바로빌 연동 전환",
            intro: "기관 통장 입출금과 세금계산서·현금영수증을 자동으로 끌어와 사회복지 재무회계 규칙에 맞는 계정과목(관·항·목·세목) 전표로 이어 주는 기능입니다.",
            points: [
              {
                title: "인허가 요건 사전 검토와 바로빌 중계 전환",
                desc: "처음 기획은 금융결제원 오픈뱅킹 직연동이었으나, 구현 전 연동 명세와 전자금융 인허가·보안심사 요건을 끝까지 확인해 수개월이 걸리는 리스크를 공유하고 즉시 상용 연동이 가능한 바로빌 SOAP 3종 중계로 방향을 바꿔 출시 일정을 지켰습니다.",
              },
              {
                title: "<code>관·항·목·세목</code> 예산·결의 체계 반영",
                desc: "일반 기업 복식부기와 다른 사회복지시설 재무회계 규칙의 세입·세출 예산 과목 트리와 추경 예산 검증 흐름에 맞춰 계정과목 구조를 설계했습니다.",
              },
            ],
          },
          {
            tabLabel: "1년 소급 수집 · 회계장부 정합성",
            img: "/shots/bodum-biz-ledger.webp",
            alt: "결의서·현금출납장·총계정원장 조회 및 출력 화면",
            caption: "<strong>결의서 · 현금출납장 · 총계정원장 (클릭 시 확대)</strong> — 수집된 거래 내역이 결의서 승인과 장부 일괄 출력으로 이어집니다.",
            meta: "장기 조회 구간 자동 분할 · 거래 고유키 중복 방지 · 장부 잔액 검증",
            title: "1년 치 거래 소급 수집과 중복 전표 방지",
            intro: "신규 가입한 요양기관의 연초부터 밀린 1년 치 통장·증빙 내역을 한 번에 끌어와 결의서·현금출납장·총계정원장으로 맞추는 회계장부 화면입니다.",
            points: [
              {
                title: "조회 일수 제한 대응 구간 분할 수집",
                desc: "세무 대행사가 과거 1년 치 내역을 한꺼번에 불러올 때 외부 API의 1회 조회 일수 제한에 걸려 끊기지 않도록 서버에서 기간을 자동으로 잘라 순차 수집하게 처리했습니다.",
              },
              {
                title: "거래 고유키 기반 중복 전표 차단",
                desc: "수집 버튼을 여러 번 누르거나 기간이 겹쳐 조회하더라도 거래 고유키 기준으로 기존 내역을 갱신해 중복 전표 생성이나 현금출납장 잔액 틀어짐이 생기지 않게 막았습니다.",
              },
            ],
          },
        ],
      },
      {
        id: "tomcat-cert",
        badge: "02",
        label: "Java 21 · Tomcat 11 공동인증 서버",
        items: [
          {
            tabLabel: "Java · Tomcat 공동인증 서버 구축",
            img: "/shots/bodum-pki-cert.webp",
            alt: "Java Tomcat 공동인증 보안툴킷 서버 모듈 설치 및 검수 확인서",
            caption: "<strong>공동인증 보안툴킷 서버 모듈 설치·검수 확인서 (클릭 시 확대)</strong> — Java · 리눅스 네이티브(<code>JNI</code>) 보안툴킷 기반 전자서명 검증 및 인증서 관리 서버입니다.",
            meta: "Java 21 · Maven · Tomcat 11 · 공인인증 보안툴킷(JNI) · AES 암호화",
            title: "Java 21 · Tomcat 11 공동인증서 서버",
            intro: "세무 대행과 정부 시스템 연계를 위해 각 요양기관의 공동인증서(.pfx)를 웹에서 전자서명 검증 후 안전하게 수집·보관해야 해서 구축한 전용 인증 서버입니다.",
            points: [
              {
                title: "<code>JNI</code> 보안툴킷 구동을 위한 <code>Tomcat 11</code> 분리",
                desc: "인증기관 서버 보안툴킷(Java 라이브러리 + 리눅스 C 네이티브 모듈)이 Java 전용이라 <code>NestJS(Node.js)</code> 안에서는 실행할 수 없었습니다. 그래서 <code>Java 21 + Maven + Tomcat 11</code> 서블릿 서버를 별도 Docker 컨테이너로 직접 개발해 전자서명 검증과 기관별 <code>.pfx</code> 보관을 처리했습니다.",
              },
              {
                title: "인증서 비밀번호 <code>AES</code> 암호화와 평문 차단",
                desc: "회계 백엔드에서는 인증서 비밀번호와 만료일만 받아 랜덤 IV 기반 <code>AES</code>로 암호화해 저장하고, 일반 화면 조회 API에서는 비밀번호 평문이 절대 내려가지 않도록 권한과 경로를 분리했습니다.",
              },
            ],
          },
        ],
      },
      {
        id: "w4c",
        badge: "03",
        label: "보건복지부 W4C 27개 표준연계 인증",
        items: [
          {
            tabLabel: "보건복지부 W4C 공식 검증 결과서",
            img: "/shots/bodum-w4c-cert.webp",
            alt: "보건복지부 W4C 표준연계 공식 검증 결과서 공문",
            caption: "<strong>보건복지부 W4C 표준연계 공식 검증 결과서 (클릭 시 확대)</strong> — 예결산·결의서·원장·종사자·급여 등 27개 항목 모두 공식 ‘적합’ 인증을 받았습니다.",
            meta: "NestJS · SOAP 27개 표준연계 · 원시 Fault XML 복원 · ARIA-256",
            title: "보건복지부 W4C 27개 표준연계 인증",
            intro: "요양기관이 회계·인사 데이터를 보건복지부 사회서비스정보시스템(W4C)에 따로 수기 업로드하지 않고 클릭만으로 바로 전송할 수 있게 만든 27개 정부 표준연계 모듈입니다.",
            points: [
              {
                title: "가려지던 원본 에러 XML 확인과 누락 항목 조율",
                desc: "연계 테스트 중 정부 서버가 오류를 돌려줄 때 <code>nestjs-soap</code> 라이브러리가 원본 XML을 버려 거부 사유를 알 수 없었습니다. 원본 <code>Fault XML</code>을 꺼내 확인하는 코드를 작성해 원인을 찾고, 공식 가이드에 빠져 있던 필수 항목은 사회보장정보원 담당자와 실제 패킷을 대조해 확정했습니다.",
              },
              {
                title: "<code>ARIA-256</code> 공백 패딩 구현과 사전 검증",
                desc: "일반적인 <code>PKCS#7</code> 패딩으로 암호화해 보냈더니 수신 측 복호화 오류가 나서, 정부 규격에 맞는 16바이트 공백(<code>0x20</code>) 패딩 암·복호화기와 전송 전 사전 검증 API를 직접 구현해 27개 전 항목 공식 적합 공문을 받았습니다.",
              },
            ],
          },
        ],
      },
    ],
  },

  baraem: {
    kicker: "실무 프로젝트 · 바램인터렉티브 개발팀 대리 (2021.04 ~ 2022.07 · 1년 4개월 · 총 12건)",
    title: "바램인터렉티브 — 대학 취업지원 포털 · 다단계 정산 · 바우처 노무 ERP",
    summary:
      "Laravel(PHP)로 대학 포털, 다단계 수당 정산 쇼핑몰, 바우처 급여·법정수당 시뮬레이션 등 12건을 개발하고 주요 5건은 고객사 PM을 겸임했습니다.",
    links: [
      { label: "참여 프로젝트 이력 (1p PDF)", href: "/docs/taeyoung-project-history.pdf" },
      { label: "아라마루 사이트", href: "https://aramaruaquarium.com" },
    ],
    tabs: [
      {
        id: "donga-university",
        badge: "01",
        label: "동아대 취업지원 포털 (예약·SSO·워크넷)",
        items: [
          {
            tabLabel: "학생용 통합 포털 · 예약 · 워크넷",
            img: "/shots/baraem-donga-portal.webp",
            alt: "동아대학교 취업지원실 학생용 메인 포털 화면",
            caption: "<strong>동아대학교 취업지원실 학생 포털 (클릭 시 확대)</strong> — 스터디룸 예약, 취업상담·특강 대기접수, 취업 제휴 서비스와 워크넷 채용 연동을 통합했습니다.",
            meta: "Laravel 8 · 고객사 PM 겸임 · 스터디룸 예약 · 취업상담/특강 신청 · 워크넷 OpenAPI",
            title: "동아대 취업지원 포털 · 예약 · 워크넷 연동",
            intro: "학생들이 스터디룸을 빌리고 진로·취업 상담과 특강 프로그램에 신청하며 학과별 채용 공고를 확인하는 대학 취업지원 통합 포털입니다.",
            points: [
              {
                title: "스터디룸 예약과 특강 프로그램 자동 대기접수",
                desc: "스터디룸 예약 시 동반 이용 학생들의 학번까지 함께 매핑해 같은 시간대 중복 예약을 막고 주 2회 한도·노쇼 2회 시 자동 이용 제한을 걸었습니다. 취업 특강·프로그램은 정원이 차면 자동으로 대기접수로 넘어가는 5단계 모집 상태와 일정 달력을 구현했습니다.",
              },
              {
                title: "워크넷 OpenAPI 명세 대조와 범위 역제안",
                desc: "학교 측에서 민간 유료 채용 포털 수준의 기능을 원했을 때 무조건 된다고 하지 않고 워크넷 공개 OpenAPI의 실제 응답 필드를 전부 확인해, 자체 구현 가능한 범위(채용·직업사전·60여 개 학과 매핑)와 외부 제휴로 넘길 범위를 역제안해 학사 일정을 맞췄습니다.",
              },
            ],
          },
          {
            tabLabel: "관리자 백오피스 · SSO · 보안 점검",
            img: "/shots/baraem-donga-admin.webp",
            alt: "동아대학교 취업지원실 관리자 백오피스 화면",
            caption: "<strong>취업지원실 관리자 백오피스 (클릭 시 확대)</strong> — 19개 직무 기반 ‘학생 알리미’, 스터디룸 휴관·노쇼 관리, 허용 IP 통제 및 접근 로그 화면입니다.",
            meta: "교내 KISA SEED 암호화 SSO · 학사 Oracle DB 연동 · 대학 보안 자율점검 통과",
            title: "교내 SSO · 학사 DB 연동과 보안 점검",
            intro: "학사 DB의 재학·학과 정보와 연동해 관심 직무별 채용·프로그램 알림을 보내고, 대학 정보보안 기준에 맞춰 관리자 접근을 통제한 백오피스입니다.",
            points: [
              {
                title: "<code>KISA SEED</code> SSO 복호화와 직무 알리미",
                desc: "학교 포털에서 넘어오는 <code>SEED</code> 암호화 토큰을 복호화해 학사 Oracle DB와 학생 정보를 연결하고, 학생이 고른 19개 관심 직무에 맞춰 채용 공고와 취업 프로그램 소식을 묶어 보내는 알림 기능을 구축했습니다.",
              },
              {
                title: "접근 통제 · 감사 로그 기반 보안 점검 통과",
                desc: "대학 보안 자율점검 항목에 맞춰 중복 로그인 방지, 10분 미사용 시 자동 로그아웃, 백오피스 허용 IP 접근 통제와 전 메뉴 열람·다운로드 감사 로그를 구현해 점검을 통과했습니다.",
              },
            ],
          },
        ],
      },
      {
        id: "rencu-settlement",
        badge: "02",
        label: "렌쿠 다단계 쇼핑몰 · 직급별 수당 정산",
        items: [
          {
            tabLabel: "직급별 산하 실적 · 수수료 정산",
            img: "/shots/baraem-rencu-settlement.webp",
            alt: "렌쿠 다단계 등급별 판매원 실적 및 렌탈·일시불 수수료 집계 화면(테스트 계정)",
            caption: "<strong>렌쿠(<code>rencu</code>) 직급별 산하 실적·수수료 집계 화면 (테스트 계정 · 클릭 시 확대)</strong> — 산하 인원, 렌탈·일시불 매출, 개인·팀 수수료와 건별 주문을 추적합니다.",
            meta: "Laravel (PHP) · MariaDB · 추천·소속 계보 트리 · 직급 차액·성과금 분배",
            title: "렌쿠 다단계 직급 승격과 수당 정산",
            intro: "가전 렌탈·일시불 상품을 판매하는 다단계 영업 조직에 맞춰, 누가 누구를 모집했고 상위 라인에 어떤 직급자가 있는지에 따라 건별 수수료가 나뉘어 떨어지는 판매·정산 사이트입니다.",
            points: [
              {
                title: "4단계 직급 승격과 추천 라인별 수당 분배",
                desc: "개인 누적 판매, 직접 모집한 하위 직급자 수, <code>월 팀 100건 이상 5개월 연속 유지</code> 조건을 함께 따져 승격과 미달 사유를 계산하고, 주문마다 판매원 직접 수당(<code>58~97%</code>), 모집 보너스(<code>10%</code>), 중간 직급 차액, 최상위 팀 <code>5%</code> 성과금이 계보에 따라 나뉘어 정산되게 구현했습니다.",
              },
              {
                title: "산하 계보 매출 권한 분리와 요율 이력 관리",
                desc: "같은 지사·그룹 소속이라도 옆 라인 실적은 볼 수 없도록 본인 아래 추천 계보에 속한 매출·수당만 조회되게 권한을 설계하고, 수수료율이 바뀔 때 과거 정산 금액이 달라지지 않도록 적용 시점별로 요율을 나누어 저장했습니다.",
              },
            ],
          },
        ],
      },
      {
        id: "finecare-ilgada-pm",
        badge: "03",
        label: "일가다(바우처 급여·법정수당) · 파인케어",
        items: [
          {
            tabLabel: "일가다 바우처 급여·법정수당 계산",
            svg: BARAEM_ILGADA_SVG,
            caption: "<strong>일가다 4단계 급여·수지 정산 구조</strong> — 노무 자문사와 42개 급여 조건의 연쇄 영향과 73개 산식을 먼저 확정한 뒤 구현했습니다.",
            meta: "Laravel (PHP) · MariaDB · 구/신규 바우처 원장 파싱 · 노무 자문사 산식 검증",
            title: "일가다 바우처 급여 · 법정수당 정산",
            intro: "장애인 활동지원 등 바우처 기관은 결제된 바우처 시간으로 수입이 들어오지만 활동지원사에게는 근로기준법상 주휴·야간·연차 수당을 챙겨 줘야 해서, 그 차액과 기관 수지를 자동 계산해 주는 노무 정산 시스템입니다.",
            points: [
              {
                title: "구·신규 원장 호환과 국비·지방비 중복 처리",
                desc: "단말기 개편 전후 엑셀 원장을 모두 읽게 만들고, 하루에 국비와 시도·시군구비 바우처를 함께 썼을 때 전체 근무일수 중복은 빼면서도 지방비 근무일수가 <code>0일</code>로 사라지지 않도록 노무 자문사와 우선순위 규칙 및 과오반납 차감을 확정해 반영했습니다.",
              },
              {
                title: "야간·휴일 시간 분리와 법정수당 차액 산출",
                desc: "<code>휴일 밤 9시~다음 날 새벽 4시</code>처럼 날짜를 넘기는 근무를 자정 기준으로 쪼개 야간(<code>22~06시</code>)·휴일 가산 시간을 각각 구하고, 유급휴일 근무 계획표와 실제 출근 여부를 대조해 바우처 수입 대비 법정수당 차액을 계산했습니다.",
              },
            ],
          },
          {
            tabLabel: "세무 기장 ERP · 고객사 PM 수행",
            img: "/shots/baraem-aramaru.webp",
            alt: "아쿠아리움 아라마루 실제 운영 사이트 화면",
            caption: "<strong>아쿠아리움 아라마루 (<code>aramaruaquarium.com</code> · 클릭 시 확대)</strong> — 고객사 PM과 개발을 맡아 현재까지 운영 중인 사이트입니다.",
            meta: "총 12건 구축 · 주요 5건 고객사 PM 겸임 · 파인케어(세무 ERP) · 동아대 발전기금",
            title: "세무 ERP 구축 및 고객사 PM 수행",
            intro: "1년 4개월간 세무 서식 기장 ERP(파인케어), 바우처 노무 정산(일가다), 다단계 정산(렌쿠), 대학 포털·발전기금 등 12개 프로젝트를 구축하며 요구사항 정리부터 배포까지 맡았습니다.",
            points: [
              {
                title: "정산 연쇄 영향 항목 사전 확정",
                desc: "급여·수수료 시스템은 시급이나 기준 시간 하나만 바뀌어도 주휴·연차·4대보험·사업주 수익까지 연쇄로 바뀝니다. 코딩 전에 자문 노무사·고객사와 반올림 단위와 예외 케이스를 문서로 먼저 못 박아 재작업을 줄였습니다.",
              },
              {
                title: "이후 장기요양 청구·회계 SaaS 설계 기반",
                desc: "이 시기에 바우처 결제 원장, 원천세·4대보험 공제, 기관 회계 서식을 직접 다뤄 본 경험이 이후 보듬케어의 건보공단 청구 검증과 보듬케어 비즈 단독 구축으로 자연스럽게 이어졌습니다.",
              },
            ],
          },
        ],
      },
    ],
  },

  "mgame-platforms": {
    kicker: "실무 프로젝트 · ㈜엠게임 병행 플랫폼 & ㈜핑고 커머스 백엔드 (2023.04 ~ 2026.07)",
    title: "누미네 마켓플레이스 · 쿠스 · 핑고",
    summary: "게임 아이템 마켓플레이스(누미네), LLM 웹소설·채팅(쿠스), 쇼핑 커머스(핑고) 백엔드 개발 요약입니다.",
    links: [{ label: "누미네 마켓플레이스 (market.numine.io)", href: "https://market.numine.io/games" }],
    tabs: [
      {
        id: "numine-market",
        badge: "01",
        label: "마켓플레이스 · LLM · 커머스 백엔드",
        items: [
          {
            tabLabel: "누미네 거래소 · 쿠스 · 핑고",
            img: "/shots/mgame-numine-items.webp",
            alt: "누미네 마켓플레이스 실시간 아이템 매물 및 시세 화면",
            caption: "<strong>누미네 마켓플레이스 거래소 화면 (클릭 시 확대)</strong> — 실시간 아이템 매물·시세 조회 및 모바일 지갑 연동 거래를 지원합니다.",
            meta: "TypeScript · NestJS · Prisma · MariaDB · LLM API",
            title: "누미네 거래소 · 쿠스 · 핑고 백엔드",
            intro: "보듬케어와 병행해 수행한 사내 신규 플랫폼 2건과 이후 커머스 스타트업 백엔드 총괄 내역입니다.",
            points: [
              {
                title: "누미네 마켓플레이스·지갑 &amp; 쿠스(LLM 웹소설·채팅) 백엔드",
                desc: "게임별 아이템 매물 등록·시세 조회·거래 체결 API와 모바일 지갑 입출금 동기화 서버(<code>누미네</code>), 세계관·캐릭터 설정 기반 외부 LLM 연동 소설 이어쓰기·채팅 서버(<code>쿠스</code>)를 <code>NestJS · Prisma</code>로 개발했습니다.",
              },
              {
                title: "핑고 쇼핑 커머스 백엔드 총괄 (개발팀 팀장 · 2026.05 ~ 2026.07, 회사 폐업)",
                desc: "쇼핑 커머스 플랫폼의 회원·상품 카탈로그·주문 처리 백엔드 API 설계와 개발을 총괄했으며, 7월 말 회사 폐업 이후에도 연말까지 잔여 백엔드 마무리 작업을 지원했습니다.",
              },
            ],
          },
        ],
      },
    ],
  },

  "busan-ibc": {
    kicker: "실무 프로젝트 · 부산인터넷방송국 개발팀 주임 (2019.12 ~ 2021.03 · 총 23건)",
    title: "부산인터넷방송국 — 쇼핑몰·예약 웹/어드민(16건) 및 안드로이드 앱(7건)",
    summary: "다수 쇼핑몰(상품·주문·결제)·숙박 예약·여행 견적·구형 DB 이관 웹 16건과 Google Play 출시 안드로이드 앱 7건 개발 요약입니다.",
    links: [{ label: "참여 프로젝트 이력 (1p PDF)", href: "/docs/taeyoung-project-history.pdf" }],
    tabs: [
      {
        id: "web-reservation-erp",
        badge: "01",
        label: "쇼핑몰·예약 웹 16건 & 안드로이드 앱 7건",
        items: [
          {
            tabLabel: "쇼핑몰·예약·기관 웹 & 안드로이드 앱",
            img: "/shots/busan-cidi.webp",
            alt: "부산 동의대 IT융합부품연구소 실제 운영 화면",
            caption: "<strong>부산 동의대 IT융합부품연구소 (<code>cidi.re.kr</code> · 클릭 시 확대)</strong> — 연구소 웹 및 자료·공지 관리 백오피스 구축 화면입니다.",
            meta: "Java · Android SDK · PHP · Go · MariaDB · Google Play 출시",
            title: "쇼핑몰·예약 웹 16건 및 안드로이드 앱 7건",
            intro: "첫 실무에서 여러 업종의 쇼핑몰과 예약 사이트, 백오피스, 네이티브 모바일 앱을 처음부터 출시까지 직접 만들며 기본기를 다진 시기입니다.",
            points: [
              {
                title: "다수 쇼핑몰 · 숙박 예약 · 여행 견적 · 구형 DB 데이터 이관 (웹 16건)",
                desc: "여러 업종의 쇼핑몰(<code>자연아 놀자</code> 외 상품·주문·결제·관리자), 객실·캠핑 예약(<code>이화동·캠핑칸</code>), 맞춤 여행 견적(<code>여명여행</code>), 구형 DB 스키마 분석 및 이관(<code>부산 청년두드림</code>), 장학회 기부금 관리 등 16건을 구축했습니다.",
              },
              {
                title: "결제·통신 모듈 및 Google Play 출시 네이티브 앱 (안드로이드 7건)",
                desc: "외주 수탁 <code>유니페이</code> 결제·통신 모듈을 비롯해 <code>전북 건설기계부품연구원</code>, <code>부산외대 디지털스토리</code> 등 네이티브 안드로이드 앱 7건을 개발해 출시했습니다.",
              },
            ],
          },
        ],
      },
    ],
  },
};

export default function setupCaseStudies() {
  if (document.querySelector(".case-overlay")) {
    return;
  }

  const overlay = document.createElement("div");
  overlay.className = "case-overlay asscroll-block";
  overlay.setAttribute("hidden", "");
  overlay.innerHTML = `
    <div class="case-backdrop" data-case-close></div>
    <section class="case-dialog" role="dialog" aria-modal="true" aria-labelledby="case-dialog-title" tabindex="-1">
      <header class="case-header">
        <div class="case-header-main">
          <p class="case-kicker" id="case-dialog-kicker"></p>
          <h2 class="case-title" id="case-dialog-title"></h2>
        </div>
        <div class="case-header-actions">
          <div class="case-header-links" id="case-header-links"></div>
          <button type="button" class="case-close-btn" data-case-close aria-label="상세 창 닫기">
            <span aria-hidden="true">✕</span> 닫기
          </button>
        </div>
      </header>

      <div class="case-body" id="case-dialog-scroller">
        <div class="case-summary-bar">
          <p class="case-summary" id="case-dialog-summary"></p>
          <div class="case-ext-links" id="case-dialog-links"></div>
        </div>

        <nav class="case-tabs" id="case-dialog-tabs" role="tablist" aria-label="설계 주제 목록"></nav>

        <article class="case-panel" id="case-dialog-panel" role="tabpanel">
          <div class="case-panel-head">
            <h3 class="case-panel-title" id="case-panel-title"></h3>
            <p class="case-panel-meta" id="case-panel-meta"></p>
          </div>
          <div class="case-panel-content" id="case-panel-content"></div>
        </article>

        <footer class="case-footer-nav">
          <button type="button" class="case-step-btn" id="case-prev-btn"></button>
          <button type="button" class="case-step-btn" id="case-next-btn"></button>
        </footer>
      </div>
    </section>
  `;
  document.body.appendChild(overlay);

  const dialog = overlay.querySelector(".case-dialog");
  const scroller = overlay.querySelector("#case-dialog-scroller");
  const kickerEl = overlay.querySelector("#case-dialog-kicker");
  const titleEl = overlay.querySelector("#case-dialog-title");
  const summaryEl = overlay.querySelector("#case-dialog-summary");
  const linksEl = overlay.querySelector("#case-dialog-links");
  const headerLinksEl = overlay.querySelector("#case-header-links");
  const tabsEl = overlay.querySelector("#case-dialog-tabs");
  const panelHeadEl = overlay.querySelector(".case-panel-head");
  const panelTitleEl = overlay.querySelector("#case-panel-title");
  const panelMetaEl = overlay.querySelector("#case-panel-meta");
  const panelContentEl = overlay.querySelector("#case-panel-content");
  const prevBtn = overlay.querySelector("#case-prev-btn");
  const nextBtn = overlay.querySelector("#case-next-btn");

  let activeProjectKey = null;
  let lastTriggerEl = null;

  overlay.addEventListener("wheel", (e) => e.stopPropagation(), { passive: true });
  overlay.addEventListener("touchmove", (e) => e.stopPropagation(), { passive: true });

  const LEGACY_TAB_ALIASES = {
    "country-archive": "country-globe",
    mindmap: "event-domain",
    spacetime: "event-domain",
    "flow-3d": "event-domain",
    "ai-matching": "ai-system",
    "ai-governance": "ai-system",
    "quality-pdf-security": "cicd-k8s",
    "coos-pinggo": "numine-market",
    "native-android-apps": "web-reservation-erp",
  };

  function bindInnerShowcases(root) {
    root.querySelectorAll(".cs-showcase").forEach((box) => {
      const btns = box.querySelectorAll(".cs-shot-tab");
      const slides = box.querySelectorAll(".cs-shot-slide");
      if (!btns.length || slides.length < 2) return;

      btns.forEach((btn, targetIdx) => {
        btn.addEventListener("click", () => {
          btns.forEach((b, i) => b.classList.toggle("is-active", i === targetIdx));
          slides.forEach((slide, i) => {
            const active = i === targetIdx;
            slide.hidden = !active;
            const vid = slide.querySelector("video");
            if (vid) {
              if (active) vid.play().catch(() => {});
              else vid.pause();
            }
          });
        });
      });
    });
  }

  function renderSplitItems(root, items) {
    const subTabsHtml = `<div class="cs-shot-tabs" role="tablist" aria-label="세부 화면 및 설계 전환">
      ${items
        .map(
          (it, idx) =>
            `<button type="button" class="cs-shot-tab${idx === 0 ? " is-active" : ""}" role="tab" aria-selected="${idx === 0}" data-item-idx="${idx}">${it.tabLabel}</button>`
        )
        .join("")}
    </div>`;

    const slidesHtml = items
      .map((it, idx) => {
        const hiddenAttr = idx === 0 ? "" : " hidden";
        if (it.videoWebm || it.videoMp4) {
          return `
            <figure class="cs-split-figure"${hiddenAttr}>
              <div class="cs-split-stage">
                <video ${idx === 0 ? "autoplay " : ""}loop muted playsinline preload="metadata"${it.poster ? ` poster="${it.poster}"` : ""}>
                  ${it.videoWebm ? `<source src="${it.videoWebm}" type="video/webm" />` : ""}
                  ${it.videoMp4 ? `<source src="${it.videoMp4}" type="video/mp4" />` : ""}
                </video>
              </div>
              <figcaption>${it.caption || ""}</figcaption>
            </figure>
          `;
        }
        if (it.svg) {
          return `
            <figure class="cs-split-figure"${hiddenAttr}>
              <div class="cs-split-stage cs-split-svg-stage">${it.svg}</div>
              <figcaption>${it.caption || ""}</figcaption>
            </figure>
          `;
        }
        return `
          <figure class="cs-split-figure cs-fig"${hiddenAttr}>
            <a class="cs-split-stage" href="${it.img}">
              <img src="${it.img}" alt="${it.alt || ""}" decoding="async" />
            </a>
            <figcaption>${it.caption || ""}</figcaption>
          </figure>
        `;
      })
      .join("");

    root.innerHTML = `
      <div class="cs-split-wrap">
        ${subTabsHtml}
        <div class="cs-split-grid">
          <div class="cs-split-media">${slidesHtml}</div>
          <div class="cs-split-detail" aria-live="polite"></div>
        </div>
      </div>
    `;

    const detailEl = root.querySelector(".cs-split-detail");
    const subBtns = root.querySelectorAll(".cs-shot-tab");
    const figures = root.querySelectorAll(".cs-split-figure");

    function activateItem(targetIdx) {
      const item = items[targetIdx] || items[0];
      subBtns.forEach((btn, i) => {
        const active = i === targetIdx;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });
      figures.forEach((fig, i) => {
        const active = i === targetIdx;
        fig.hidden = !active;
        const vid = fig.querySelector("video");
        if (vid) {
          if (active) vid.play().catch(() => {});
          else vid.pause();
        }
      });

      const pointsHtml = (item.points || [])
        .map(
          (pt, pIdx) => `
            <li>
              <span class="cs-takeaway-num">${String(pIdx + 1).padStart(2, "0")}</span>
              <div><strong>${pt.title}</strong> — ${pt.desc}</div>
            </li>
          `
        )
        .join("");

      detailEl.innerHTML = `
        ${item.meta ? `<p class="cs-detail-meta">${item.meta}</p>` : ""}
        <h3 class="cs-detail-title">${item.title || ""}</h3>
        ${item.intro ? `<p class="cs-detail-intro">${item.intro}</p>` : ""}
        <ul class="cs-detail-points">${pointsHtml}</ul>
      `;
      detailEl.scrollTop = 0;
    }

    subBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activateItem(Number(btn.dataset.itemIdx));
      });
    });

    activateItem(0);
  }

  function renderTab(index, scrollMode = "initial") {
    const study = CASE_STUDIES[activeProjectKey];
    if (!study) return;
    const safeIdx = Math.max(0, Math.min(study.tabs.length - 1, index));
    const tab = study.tabs[safeIdx];

    let activeBtn = null;
    tabsEl.querySelectorAll(".case-tab-btn").forEach((btn, idx) => {
      const selected = idx === safeIdx;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", String(selected));
      if (selected) activeBtn = btn;
    });

    const isSplitMode = Array.isArray(tab.items) && tab.items.length > 0;
    dialog.classList.toggle("is-compact-split", isSplitMode);

    if (isSplitMode) {
      panelHeadEl.hidden = true;
      panelTitleEl.textContent = "";
      panelMetaEl.textContent = "";
      renderSplitItems(panelContentEl, tab.items);
    } else {
      panelHeadEl.hidden = false;
      panelTitleEl.textContent = tab.title;
      panelMetaEl.textContent = tab.meta || "";
      panelContentEl.innerHTML = tab.html;
      bindInnerShowcases(panelContentEl);
    }

    const prevTab = study.tabs[safeIdx - 1];
    const nextTab = study.tabs[safeIdx + 1];

    if (prevTab) {
      prevBtn.hidden = false;
      prevBtn.textContent = `← 이전: ${prevTab.label}`;
      prevBtn.onclick = () => renderTab(safeIdx - 1, "switch");
    } else {
      prevBtn.hidden = true;
    }

    if (nextTab) {
      nextBtn.hidden = false;
      nextBtn.textContent = `다음: ${nextTab.label} →`;
      nextBtn.onclick = () => renderTab(safeIdx + 1, "switch");
    } else {
      nextBtn.hidden = true;
    }

    if (activeBtn && window.innerWidth <= 820) {
      activeBtn.scrollIntoView({ block: "nearest", inline: "center" });
    }

    if (scrollMode === "initial") {
      scroller.scrollTop = 0;
    } else if (scrollMode === "switch") {
      const summaryBar = overlay.querySelector(".case-summary-bar");
      const targetTop = summaryBar ? summaryBar.offsetHeight + 12 : 0;
      if (window.innerWidth <= 820 || scroller.scrollTop > targetTop) {
        scroller.scrollTop = targetTop;
      }
    }

    const nextHash = `#case-${activeProjectKey}:${tab.id}`;
    if (window.location.hash !== nextHash) {
      history.replaceState(null, "", nextHash);
    }
  }

  const preloadedProjects = new Set();
  function preloadStudyImages(projectKey, study) {
    if (preloadedProjects.has(projectKey)) return;
    preloadedProjects.add(projectKey);
    const urls = new Set();
    for (const tab of study.tabs || []) {
      for (const it of tab.items || []) {
        if (it.img) urls.add(it.img);
        if (it.poster) urls.add(it.poster);
      }
      const matches = (tab.html || "").matchAll(/src="(\/shots\/[^"]+\.(?:webp|png|jpg|jpeg))"/gi);
      for (const m of matches) {
        urls.add(m[1]);
      }
    }
    urls.forEach((url) => {
      const img = new Image();
      img.decoding = "async";
      img.src = url;
    });
  }

  function openCase(projectKey, tabId = null, triggerEl = null) {
    const study = CASE_STUDIES[projectKey];
    if (!study) return;

    preloadStudyImages(projectKey, study);

    if (triggerEl) {
      lastTriggerEl = triggerEl;
    }
    activeProjectKey = projectKey;

    kickerEl.textContent = study.kicker;
    titleEl.textContent = study.title;
    summaryEl.textContent = study.summary;

    const links = study.links || [];
    const linksHtml = links
      .map(
        (link) =>
          `<a class="case-ext-link" href="${link.href}" target="_blank" rel="noopener">${link.label} ↗</a>`
      )
      .join("");
    linksEl.hidden = links.length === 0;
    linksEl.innerHTML = linksHtml;
    headerLinksEl.hidden = links.length === 0;
    headerLinksEl.innerHTML = linksHtml;

    tabsEl.hidden = study.tabs.length <= 1;
    tabsEl.dataset.tabCount = String(study.tabs.length);
    tabsEl.innerHTML = study.tabs
      .map(
        (t, idx) => `
          <button type="button" class="case-tab-btn" role="tab" data-tab-idx="${idx}" aria-selected="false">
            <span class="case-tab-badge">${t.badge}</span>
            <span class="case-tab-label">${t.label}</span>
          </button>
        `
      )
      .join("");

    tabsEl.querySelectorAll(".case-tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderTab(Number(btn.dataset.tabIdx), "switch");
      });
    });

    const resolvedTabId = tabId ? LEGACY_TAB_ALIASES[tabId] || tabId : null;
    const initialIdx = resolvedTabId
      ? Math.max(
          0,
          study.tabs.findIndex((t) => t.id === resolvedTabId)
        )
      : 0;

    overlay.removeAttribute("hidden");
    document.body.classList.add("case-modal-open");
    renderTab(initialIdx, "initial");
    dialog.focus({ preventScroll: true });
  }

  function closeCase() {
    if (overlay.hasAttribute("hidden")) return;
    overlay.setAttribute("hidden", "");
    document.body.classList.remove("case-modal-open");
    activeProjectKey = null;

    if (window.location.hash.startsWith("#case-")) {
      history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus({ preventScroll: true });
      lastTriggerEl = null;
    }
  }

  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open-case]");
    if (opener) {
      e.preventDefault();
      openCase(
        opener.getAttribute("data-open-case"),
        opener.getAttribute("data-case-tab") || null,
        opener
      );
      return;
    }

    const closer = e.target.closest("[data-case-close]");
    if (closer) {
      e.preventDefault();
      closeCase();
    }
  });

  window.addEventListener(
    "keydown",
    (e) => {
      if (overlay.hasAttribute("hidden")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeCase();
        return;
      }
      if (
        e.key === "ArrowUp" ||
        e.key === "ArrowDown" ||
        e.key === "PageUp" ||
        e.key === "PageDown" ||
        e.key === "Home" ||
        e.key === "End"
      ) {
        e.stopPropagation();
      }
    },
    true
  );

  function syncFromHash() {
    const match = window.location.hash.match(/^#case-([a-z0-9-]+)(?::([a-z0-9-]+))?$/i);
    if (match && CASE_STUDIES[match[1]]) {
      openCase(match[1], match[2] || null);
    }
  }

  window.addEventListener("hashchange", syncFromHash);
  syncFromHash();
}
