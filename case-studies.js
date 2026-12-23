/**
 * 프로젝트별 상세 설계 요약 모달 (Case Study Modal).
 *
 * 본문 카드의 요약을 보완하되 글과 작은 썸네일이 겹겹이 쌓이지 않도록,
 * 각 탭은 [가로 전체 폭 대화면 쇼케이스 1개 + 핵심 문제 해결 3~4줄]로 한 화면 안에 읽히게 구성하고,
 * 세부 코드·테이블 전문은 상단 제출용 PDF(7p·8p·1p)로 바로 열람할 수 있게 연결한다.
 */

const PAPYRUS_ERD_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>파피루스 핵심 도메인 외래키(ID) 연결 구조 (MySQL)</strong>
    <span>시대별 지도 · 국가 아카이브 · 가계도/인간관계 · 사건 인과도가 함께 참조하는 중심 테이블</span>
  </div>
  <svg viewBox="0 0 1040 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="파피루스 핵심 도메인 외래키 구조도">
    <defs>
      <marker id="csErdArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
      </marker>
    </defs>
    <rect x="2" y="6" width="232" height="106" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="2" y="6" width="232" height="26" rx="6" fill="#1E293B" />
    <text x="12" y="23" font-size="11.4" font-weight="700" fill="#FFFFFF">Country · Polity (시대별 국가)</text>
    <text x="12" y="48" font-size="10.4" fill="#334155">· startYear ~ endYear 존속 기간</text>
    <text x="12" y="67" font-size="10.4" fill="#334155">· 국가 교체 vs 정권 교체 · 내각</text>
    <text x="12" y="86" font-size="10.4" fill="#334155">· 영토 변천 · 지리 · 조약 · 경제</text>

    <line x1="234" y1="59" x2="268" y2="59" stroke="#64748B" stroke-width="1.5" marker-end="url(#csErdArr)" />

    <rect x="272" y="6" width="254" height="106" rx="6" fill="#EEF2FF" stroke="#334687" stroke-width="1.5" />
    <rect x="272" y="6" width="254" height="26" rx="6" fill="#334687" />
    <text x="284" y="23" font-size="11.4" font-weight="700" fill="#FFFFFF">Event (단일 · 대형 묶음 사건)</text>
    <text x="284" y="48" font-size="10.4" fill="#1E293B">· parentEventId · 시기 묶음(Phase)</text>
    <text x="284" y="67" font-size="10.4" fill="#1E293B">· EventRelation 원인 ↔ 결과 사슬</text>
    <text x="284" y="86" font-size="10.4" fill="#1E293B">· 참여 역할 · 개전 원장 · 양측 전력</text>

    <line x1="526" y1="59" x2="560" y2="59" stroke="#64748B" stroke-width="1.5" marker-end="url(#csErdArr)" />

    <rect x="564" y="6" width="228" height="106" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="564" y="6" width="228" height="26" rx="6" fill="#1E293B" />
    <text x="576" y="23" font-size="11.3" font-weight="700" fill="#FFFFFF">Person (인물 · 가계 · 인간관계)</text>
    <text x="576" y="48" font-size="10.3" fill="#334155">· 혈연 · 양자 입양 · 다중 배우자</text>
    <text x="576" y="67" font-size="10.3" fill="#334155">· HumanRelation(친밀·신뢰·권력·시기)</text>
    <text x="576" y="86" font-size="10.3" fill="#334155">· 직책 계승 · 생애 이동 · 동시대 비교</text>

    <line x1="792" y1="59" x2="826" y2="59" stroke="#64748B" stroke-width="1.5" marker-end="url(#csErdArr)" />

    <rect x="830" y="6" width="208" height="106" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="830" y="6" width="208" height="26" rx="6" fill="#1E293B" />
    <text x="839" y="23" font-size="10.9" font-weight="700" fill="#FFFFFF">Org · Company · Military · Party</text>
    <text x="840" y="48" font-size="10.3" fill="#334155">· 기업·일반 조직 vs 군부대·무기 분리</text>
    <text x="840" y="67" font-size="10.3" fill="#334155">· 정당 당명 변경 vs 합당·분당 계보</text>
    <text x="840" y="86" font-size="10.3" fill="#334155">· Treaty · Source (조약 · 1차 사료)</text>
  </svg>
</div>
`;

const BODUMCARE_ARCH_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>보듬케어 웹·모바일 멀티 앱 · 사내 Verdaccio 격리 · K8s 무중단 배포 구조</strong>
    <span>Nx 모노레포 · NestJS(api·biz-api) + Next.js/React/RN · 사내 Verdaccio(외주 코드 보호) · 물리 MariaDB 3종 · Jenkins/K8s</span>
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
    <text x="28" y="74" font-size="9.7" fill="#334155">· staff (센터 ERP 웹 · 현장 RN 앱)</text>
    <text x="28" y="91" font-size="9.7" fill="#334155">· protector (보호자 소통 앱 · 웹)</text>
    <text x="28" y="108" font-size="9.7" fill="#334155">· website (Next.js 알림톡·벡터 PDF)</text>
    <text x="28" y="125" font-size="9.7" fill="#334155">· partner / bas (세무·회계 웹)</text>
    <text x="28" y="146" font-size="9.4" font-weight="700" fill="#334687">@bodumcare/api-sdk (외주 readonly 배포)</text>

    <line x1="252" y1="100" x2="274" y2="100" stroke="#334687" stroke-width="1.7" marker-end="url(#csArchArr)" />

    <rect x="278" y="38" width="286" height="122" rx="6" fill="#EEF2FF" stroke="#A5B4FC" />
    <text x="288" y="56" font-size="10.5" font-weight="700" fill="#334687">백엔드 &amp; 인증·연동 계층 (TypeScript · NestJS)</text>
    <text x="288" y="75" font-size="9.9" font-weight="700" fill="#0F172A">NestJS API 서버 (api · biz-api / HPA 2~6 파드)</text>
    <text x="288" y="92" font-size="9.4" fill="#334155">· 현장 송영·전자동의서 · 공단 4종 동기화 · W4C · 바로빌</text>
    <text x="288" y="108" font-size="9.4" fill="#334155">· 4개 앱 독립 JWT · Reflector 메뉴 가드 · 스냅샷 검증</text>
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
    <text x="30" y="187" font-size="9.7" font-weight="700" fill="#0F172A">원클릭 로컬·DB 관리 GUI(hosts·3개 물리 DB·프로시저 자동 시딩) &amp; 보안 — AES-256-GCM 주민번호 암호화 · iron-session BFF · ULID 알림톡</text>

    <line x1="814" y1="108" x2="840" y2="108" stroke="#334687" stroke-width="2" marker-end="url(#csArchArr)" />

    <rect x="844" y="6" width="192" height="204" rx="8" fill="#F8FAFC" stroke="#334687" stroke-width="1.5" />
    <text x="856" y="26" font-size="11" font-weight="700" fill="#334687">Jenkins &amp; Kubernetes</text>
    <text x="856" y="44" font-size="12" font-weight="700" fill="#0F172A">무중단 자동 배포</text>
    <text x="856" y="68" font-size="9.8" fill="#334155">1. 동적 빌드 파드 생성</text>
    <text x="856" y="90" font-size="9.8" fill="#334155">2. Nx affected &amp; 청구 통합 테스트</text>
    <text x="856" y="112" font-size="9.8" fill="#334155">3. BuildKit --secret 주입</text>
    <text x="856" y="134" font-size="9.8" fill="#334155">4. 선행 DB Migrate Job</text>
    <text x="856" y="156" font-size="9.8" fill="#334155">5. maxUnavailable:0 롤링 배포</text>
    <text x="856" y="178" font-size="9.8" fill="#334155">6. 독립 CronJob 배치 분리</text>
    <text x="856" y="198" font-size="9.8" font-weight="700" fill="#334687">→ 주간 점검 없는 배포</text>
  </svg>
</div>
`;

const BODUMCARE_PROC_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>DB 프로시저 버전 관리 구축부터 서버 코드 전환까지의 3단계 과정 — 무이력 DB 프로시저 → Git 코드 관리 → Prisma · Kysely</strong>
    <span>DB 안에만 있어 변경 이력과 영향 범위를 알 수 없던 580여 개 프로시저를 코드로 관리한 뒤 도메인별 서버 코드로 전환</span>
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
    <text x="372" y="74" font-size="10.1" fill="#334155">· create-if-not-exists-routines.ts (약 2.8만 줄)</text>
    <text x="372" y="95" font-size="10.1" fill="#334155">· updateRoutines.ts 반영 및 PR 코드 리뷰·롤백 확보</text>
    <text x="372" y="116" font-size="10.1" fill="#334155">· 로컬 ↔ 운영 mysqldump 정규식 Diff로 누락 차단</text>
    <text x="372" y="137" font-size="10.1" fill="#334155">· 프로시저정보 명세표로 화면 ↔ 호출코드 영향 확인</text>
    <text x="372" y="162" font-size="9.7" font-weight="700" fill="#475569">남은 한계: 2.8만 줄 동시 수정 충돌 · 문자열 SQL 오타</text>

    <line x1="682" y1="99" x2="712" y2="99" stroke="#334687" stroke-width="2" marker-end="url(#csProcArr)" />

    <rect x="716" y="6" width="320" height="186" rx="7" fill="#EEF2FF" stroke="#334687" stroke-width="1.5" />
    <rect x="716" y="6" width="320" height="27" rx="7" fill="#334687" />
    <text x="728" y="24" font-size="11.2" font-weight="700" fill="#FFFFFF">3단계 · /api/v2 NestJS + Prisma + Kysely 이관</text>
    <text x="728" y="51" font-size="10.2" font-weight="700" fill="#1E3A8A">일일 센터 운영 중단 없이 도메인별 서버 코드화</text>
    <text x="728" y="74" font-size="10.1" fill="#1E293B">· 기존 PHP와 /api/v2 경로 분기 공존으로 무중단 전환</text>
    <text x="728" y="95" font-size="10.1" fill="#1E293B">· Prisma: 3개 물리 DB 스키마 이력 관리 · 일반 CRUD</text>
    <text x="728" y="116" font-size="10.1" fill="#1E293B">· Kysely&lt;DB&gt;: .prisma 타입 기반 복잡 조인·집계 이관</text>
    <text x="728" y="137" font-size="10.1" fill="#1E293B">· 컴파일 단계 컬럼 오타 차단 + 청구 스냅샷 자동 검증</text>
    <text x="728" y="162" font-size="9.7" font-weight="700" fill="#334687">→ 수기 명세표는 자동 생성 @bodumcare/api-sdk로 대체</text>
  </svg>
</div>
`;

const BODUMCARE_SDK_NX_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>서버 API 작성 → 통합 통신 SDK 자동 생성 → Nx 모노레포 연쇄 검증 &amp; 사내 Verdaccio 외주 격리 구조</strong>
    <span>프론트·모바일마다 axios/fetch를 각자 구현할 필요 없이 SDK 함수 하나로 통일하고 Nx 의존성 그래프로 연쇄 검증</span>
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
    <text x="16" y="51" font-size="10.2" font-weight="700" fill="#0F172A">api · biz-api (NestJS Controller · DTO)</text>
    <text x="16" y="73" font-size="10.0" fill="#334155">· Nestia가 DTO 타입뿐 아니라 실제 HTTP 호출 함수</text>
    <text x="16" y="91" font-size="10.0" font-family="monospace" fill="#334687">  api.functional.*(connection, dto)</text>
    <text x="16" y="109" font-size="10.0" fill="#334155">  패키지(@bodumcare/api-sdk)를 자동 생성</text>
    <rect x="16" y="124" width="266" height="48" rx="5" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="26" y="142" font-size="9.7" font-weight="700" fill="#0F172A">효과: 클라이언트별 통신 구현 제거</text>
    <text x="26" y="159" font-size="9.4" fill="#475569">웹·RN·Next 어디서든 axios/fetch 직접 작성 불필요</text>

    <line x1="296" y1="96" x2="328" y2="96" stroke="#334687" stroke-width="2" marker-end="url(#csSdkArr)" />

    <rect x="332" y="6" width="356" height="180" rx="7" fill="#EEF2FF" stroke="#334687" stroke-width="1.5" />
    <rect x="332" y="6" width="356" height="27" rx="7" fill="#334687" />
    <text x="344" y="24" font-size="11.1" font-weight="700" fill="#FFFFFF">2. 그래서 Nx 20 모노레포로 통합한 이유 (사내 코어)</text>
    <text x="344" y="51" font-size="10.2" font-weight="700" fill="#1E3A8A">서버 + SDK + 10개 웹·앱을 단일 의존성 그래프로 연결</text>
    <text x="344" y="74" font-size="10.0" fill="#1E293B">· staff(Webpack/RN) · protector(RN) · partner(Vite) · website(Next)</text>
    <text x="344" y="95" font-size="10.0" fill="#1E293B">· dependsOn: ["^build"] 연쇄 빌드로 서버 DTO가 바뀌면</text>
    <text x="344" y="114" font-size="10.0" font-weight="700" fill="#334687">  SDK 재생성 → 의존 프론트·앱 컴파일 에러가 배포 전 즉시 검출</text>
    <text x="344" y="136" font-size="10.0" fill="#1E293B">· nx show projects --affected 로 영향받는 앱만 선별 빌드·배포</text>
    <text x="344" y="159" font-size="9.6" font-weight="700" fill="#334155">+ 윈도우 원클릭 로컬·DB GUI로 3개 DB·프로시저·7개 앱 즉시 기동</text>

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
    <text x="748" y="161" font-size="9.3" fill="#475569">API 요청서(.md) · 공용 ESLint · BuildKit --secret 주입</text>
  </svg>
</div>
`;

const BODUMCARE_GUI_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>직접 제작한 윈도우용 로컬 개발 환경 · 3개 DB/프로시저 세팅 · 멀티 앱 관리 GUI 구성</strong>
    <span>Windows hosts 도메인 · Docker 3개 물리 MariaDB·프로시저 자동 시딩 · PID + TCP 포트 이중 감지 · SDK 재생성</span>
  </div>
  <svg viewBox="0 0 1040 152" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="윈도우 로컬 개발 환경 및 DB 원클릭 관리 GUI 구성도">
    <rect x="2" y="4" width="1036" height="144" rx="8" fill="#0F172A" stroke="#1E293B" stroke-width="1.5" />
    <text x="18" y="27" font-size="11.5" font-weight="700" fill="#F8FAFC">BodumCare Local Manager (Windows GUI) — 초기 도메인·3개 DB/프로시저 세팅 및 멀티 앱 통합 제어</text>
    <rect x="654" y="11" width="118" height="22" rx="4" fill="#1E293B" stroke="#334155" />
    <text x="713" y="26" text-anchor="middle" font-size="9.5" font-weight="700" fill="#93C5FD">⚙ hosts · DB 초기화</text>
    <rect x="780" y="11" width="116" height="22" rx="4" fill="#1D4ED8" />
    <text x="838" y="26" text-anchor="middle" font-size="9.6" font-weight="700" fill="#FFFFFF">▶ 전체 서비스 기동</text>
    <rect x="904" y="11" width="118" height="22" rx="4" fill="#0F766E" />
    <text x="963" y="26" text-anchor="middle" font-size="9.6" font-weight="700" fill="#FFFFFF">↻ api-sdk 재생성</text>

    <rect x="18" y="42" width="320" height="68" rx="6" fill="#1E293B" />
    <text x="30" y="60" font-size="10.2" font-weight="700" fill="#38BDF8">1. Windows 초기 환경 · 물리 DB/루틴 세팅</text>
    <text x="30" y="78" font-size="9.6" fill="#CBD5E1">· 관리자 hosts 도메인 10여 개(local-api·www·biz) 점검/등록</text>
    <text x="30" y="95" font-size="9.6" fill="#CBD5E1">· 3개 MariaDB 스키마·로컬 권한·프로시저 자동 시딩</text>

    <rect x="350" y="42" width="424" height="68" rx="6" fill="#1E293B" />
    <text x="364" y="60" font-size="10.2" font-weight="700" fill="#4ADE80">2. 멀티 컨테이너 · NestJS · 프론트 상태 이중 감시 (PID + TCP 포트)</text>
    <text x="364" y="79" font-size="9.6" font-family="monospace" fill="#E2E8F0">● mariadb(3종) :53306  ● apache-php :443  ● website(PDF) :3000</text>
    <text x="364" y="96" font-size="9.6" font-family="monospace" fill="#E2E8F0">● api :50001          ● biz-api :50002   ● staff :8888 · partner :5173</text>

    <rect x="786" y="42" width="236" height="68" rx="6" fill="#1E293B" />
    <text x="798" y="60" font-size="10.2" font-weight="700" fill="#FDE047">3. 빌드 · 실시간 로그 · 브라우저</text>
    <text x="798" y="78" font-size="9.6" fill="#CBD5E1">· prebuild 1회 후 의존성 생략 병렬 기동</text>
    <text x="798" y="95" font-size="9.6" fill="#CBD5E1">· 앱별 로그 탭 분리 &amp; 로컬 도메인 열기</text>

    <text x="18" y="131" font-size="9.8" fill="#94A3B8">효과: 프로시저 권한·3개 DB 볼륨 수동 초기화 및 터미널 7개 명령어 제거 → 신규 인원 로컬 환경 구축 이틀 → 당일 착수</text>
  </svg>
</div>
`;

const BARAEM_ILGADA_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>일가다(노무 정산) — 사회서비스 바우처 원장 기반 법정제수당 시뮬레이션 · 사업주 수지 산출 파이프라인</strong>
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
    <text x="280" y="22" font-size="11" font-weight="700" fill="#FFFFFF">2. 자정 · 야간 · 공휴일 시간 절단</text>
    <text x="280" y="47" font-size="10.1" fill="#334155">· 자정 경계(휴일 21시~익일 04시) 분리</text>
    <text x="280" y="66" font-size="10.1" fill="#334155">· 야간(22~06시 · 0.5배) 구간 절단 합산</text>
    <text x="280" y="85" font-size="10.1" fill="#334155">· 관공서 공휴일 휴일/평일 적용 분기</text>
    <text x="280" y="104" font-size="10.1" fill="#334155">· 계획표 대비 근무↔미근무 4가지 판정</text>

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
    kicker: "개인 프로젝트 · 1인 기획 · 데이터 모델링 · 풀스택 구축 (2025.12 ~ 진행 중)",
    title: "Papyrus — 사건·국가·인물·조직을 시간과 관계로 엮은 아카이브",
    summary:
      "실제 동작 화면을 크게 확인하고 각 화면별 문제 해결 과정을 바로 볼 수 있도록 4개 주제로 정리했습니다.",
    links: [
      { label: "파피루스 7p 포트폴리오 PDF", href: "/docs/taeyoung-papyrus-portfolio.pdf" },
    ],
    tabs: [
      {
        id: "country-globe",
        badge: "01",
        label: "세계 지도 · 국가 통합 아카이브",
        items: [
          {
            tabLabel: "▶ 시대별 3D 지구본",
            videoWebm: "/shots/papyrus-globe-loop.webm",
            videoMp4: "/shots/papyrus-globe-loop.mp4",
            poster: "/shots/papyrus-globe.webp",
            caption: "<strong>시대별 3D 지구본 (실제 동작)</strong> — 연도 슬라이더 구간에 맞춰 각국 사건 기둥과 지역 간 연결선이 입체로 표시됩니다.",
            meta: "Three.js · d3-geo (world-atlas) · chrono-globe.lib.ts",
            title: "연도 구간별 세계 사건을 입체로 펼치는 3D 지구본과 마커 겹침 해결",
            intro: "연도 슬라이더로 시점을 고르면 그 시기 각 나라에서 일어난 사건 기둥과 지역 간 연결선이 지구본 위에 한꺼번에 펼쳐지는 탐색 화면입니다.",
            points: [
              {
                title: "미입력 사건 좌표 3단계 자동 보완",
                desc: "세부 도시 위경도가 아직 없는 사건이 지구본에서 빠지지 않도록 <code>당시 국가 수도 → 현대국가 중심 → 소속 상위 사건 좌표</code> 순으로 좌표를 찾아 매핑했습니다.",
              },
              {
                title: "수도 한 점 겹침을 푼 고정 각도(<code>137.5°</code>) 나선 분산",
                desc: "수도로 좌표를 메우자 서울·워싱턴 한 점에 사건 기둥 수십 개가 포개져 클릭할 수 없던 문제를, 난수 대신 고정 각도 나선 간격으로 펼쳐 새로고침해도 항상 같은 자리를 유지하게 풀었습니다.",
              },
            ],
          },
          {
            tabLabel: "수장 지도 · 통치 비교",
            img: "/shots/papyrus-reign-compare.webp",
            alt: "1918년 수장 지도 및 하단 16개국 동시 통치·교전·동맹 비교표 화면",
            caption: "<strong>수장 지도와 동시 통치 비교표 (클릭 시 확대)</strong> — 선택한 해 각국 정상·재임 연차와 교전(적색)·동맹(청색) 관계를 한 표에서 대조합니다.",
            meta: "Leaflet · Polity · SovereignReign · MySQL (start_year, end_year) 인덱스",
            title: "선택한 해의 각국 정상·전쟁·동맹 대조와 시대별 동명 국가 분리",
            intro: "국가별 문서를 따로 열지 않아도 선택한 연도에 누가 각국을 이끌었고 어느 나라끼리 전쟁·동맹 중이었는지 지도와 비교표로 한눈에 대조하는 기능입니다.",
            points: [
              {
                title: "이름이 같아도 시대가 다른 국가 분리",
                desc: "1950년 ‘러시아(소련)’와 현대 ‘러시아 연방’이 섞이지 않도록 국가를 존속 기간(<code>startYear~endYear</code>)이 있는 엔티티로 분리해 그해 실존했던 국가와 재임 정상만 표시되게 설계했습니다.",
              },
              {
                title: "영토 이동 국가의 연속성 유지와 기간 복합 인덱스",
                desc: "관할 영토가 대륙→대만으로 이동한 중화민국은 국가 본체를 쪼개지 않고 ‘영토 연결 테이블’ 쪽에 기간을 달아 총통 대수를 이었으며, <code>(start_year, end_year)</code> 인덱스로 연도 이동 응답 지연을 막았습니다.",
              },
            ],
          },
          {
            tabLabel: "정부 · 내각 · 부처",
            img: "/shots/papyrus-government-era.webp",
            alt: "트럼프 2기 행정부부터 20세기 내각까지 이어지는 정부·내각·부처 화면",
            caption: "<strong>정부 · 내각 · 중앙부처 아카이브 (클릭 시 확대)</strong> — 현대 행정부부터 과거 내각까지 재임 막대, 각료 구성, 귀속 사건이 이어집니다.",
            meta: "Spring Data JPA · React Router Layout Route · 역방향 조회 60건 상한",
            title: "역대 행정부·내각·부처를 묶은 국가 상세와 탭 전환·조회 최적화",
            intro: "트럼프 2기 행정부 같은 현대 내각부터 과거 내각까지 역대 수반의 재임 막대, 각료 구성, 중앙부처 변천, 재임 중 사건을 한 국가 화면 안에서 이어 보는 아카이브입니다.",
            points: [
              {
                title: "국가 교체 vs 정권·헌정 교체 구분",
                desc: "나라 자체가 바뀐 교체와 같은 국가 안의 정권 교체를 테이블에서 구분해, 연표에서 ‘제몇 대 대통령·총리’를 이어 셀지 새로 시작할지 기준을 맞췄습니다.",
              },
              {
                title: "<code>Layout Route</code> 고정 탭바와 역방향 조회 <code>60건</code> 상한 분리",
                desc: "현대·과거 국가 13개 하위 탭 전환 시 상단 요약·탭바가 깜빡이던 문제를 라우트 분리로 없애고, 참조 사건·인물이 수백 건씩 몰리는 국가는 기본 <code>60건</code> 상한과 전체 건수(<code>totals</code>) 조회를 분리했습니다.",
              },
            ],
          },
          {
            tabLabel: "정당 이념 · 계보",
            img: "/shots/papyrus-party-detail.webp",
            alt: "정당 이념 스펙트럼 및 존속기간·선거·내각·계보 연결 화면",
            caption: "<strong>정당 · 정치 세력 계보 (클릭 시 확대)</strong> — 이념 스펙트럼과 참여 선거·내각, 개명·합당·분당 계보를 함께 추적합니다.",
            meta: "PoliticalParty · PartyAlias · PartyTransition",
            title: "단순 당명 변경과 합당·분당을 구분해 추적하는 정당 계보 모델",
            intro: "정당의 이념 스펙트럼과 참여 선거·배출 내각은 물론, 잦은 개명과 이합집산 계보를 끊김 없이 따라가는 정당 상세 화면입니다.",
            points: [
              {
                title: "단순 개명(<code>Alias</code>) vs 합당·분당(<code>Transition</code>) 테이블 분리",
                desc: "당명만 바꾼 경우까지 새 정당으로 쪼개면 역대 선거·내각 이력이 끊기므로, 동일 정당의 공식명 기간 이력과 실체가 갈라진 다대다 합당·분당 계보 테이블을 분리해 모델링했습니다.",
              },
              {
                title: "시점별 당적과 선거·내각 참여 교차 연결",
                desc: "인물의 정당 소속에도 기간을 두어 특정 사건이나 내각 구성 시점에 어느 정당 소속으로 참여했는지 어긋남 없이 조회되게 연결했습니다.",
              },
            ],
          },
          {
            tabLabel: "조약 · 협약 원장",
            img: "/shots/papyrus-treaties.webp",
            alt: "조약 및 국제협약 원장 표 화면",
            caption: "<strong>조약 · 국제협약 원장 (클릭 시 확대)</strong> — 체결 당사국, 발효·파기 상태, 세부 조항과 선행·후속 사건이 양방향으로 연결됩니다.",
            meta: "Treaty · TreatyParticipant · TerritoryTransfer",
            title: "체결 당사국·발효 상태와 앞뒤 전쟁·영토 변화를 잇는 조약 원장",
            intro: "동맹·강화·무역 협정의 당사국과 발효·파기 상태, 세부 조항을 정리하고, 그 조약을 낳은 앞선 전쟁부터 파기 후 벌어진 후속 사건까지 양방향으로 연결한 원장입니다.",
            points: [
              {
                title: "줄글 메모에 묻히던 영토 할양·조약의 정규 테이블 분리",
                desc: "전쟁 결과의 영토 이전과 조약 체결을 본문 줄글이 아닌 별도 테이블로 분리해, 국가 상세의 <code>조약 · 영토 변천</code> 탭과 사건 상세 양쪽에서 중복 입력 없이 함께 집계되게 묶었습니다.",
              },
              {
                title: "발효·탈퇴 기간 기반의 세계 정세 지도 연동",
                desc: "당사국별 서명·발효·파기 시점을 관리해 특정 연도의 세계 정세 지도를 열었을 때 그 시점에 유효했던 동맹·협약 관계선만 그려지도록 맞췄습니다.",
              },
            ],
          },
          {
            tabLabel: "핵심 테이블 구조",
            svg: PAPYRUS_ERD_SVG,
            caption: "<strong>핵심 도메인 외래키 연결 구조</strong> — 국가·사건·인물·조직을 기간과 역할이 있는 관계형 테이블로 묶었습니다.",
            meta: "MySQL 8 · Spring Data JPA · Flyway · docs/*-review.md",
            title: "모든 시각화 화면이 함께 참조하는 기간·역할 중심 관계형 스키마",
            intro: "화면마다 임시 JSON이나 별도 요약본을 두지 않고, 국가·사건·인물·조직을 기간과 역할이 달린 외래키(ID)로 연결한 중심 DB 구조입니다.",
            points: [
              {
                title: "컬럼·JSON 추가 대신 시간 이력·외래키 성질부터 분리",
                desc: "새 도메인을 붙일 때 바로 컬럼을 늘리지 않고 시간에 따라 변하는 이력인지, 다른 도메인과 외래키로 연결될 대상인지를 먼저 구분해 설계 검토 문서(<code>docs/*-review.md</code>)로 확정한 뒤 <code>Flyway</code>로 반영했습니다.",
              },
              {
                title: "단일 정본 연결로 지도·가계도·인과도·비교표 동시 구동",
                desc: "한 번 검증해 연결한 외래키 관계가 3D 지구본, 수장 비교표, 가계도, 인과 관계도, 전력 비교 차트에 그대로 재사용되어 데이터 불일치를 막았습니다.",
              },
            ],
          },
        ],
      },
      {
        id: "event-domain",
        badge: "02",
        label: "사건 상세 · 3D 전투/인과 흐름",
        items: [
          {
            tabLabel: "▶ 3D 전투 흐름도",
            videoWebm: "/shots/papyrus-spacetime-loop.webm",
            videoMp4: "/shots/papyrus-spacetime-loop.mp4",
            poster: "/shots/papyrus-spacetime-cube.webp",
            caption: "<strong>지도·시간축 3D 전투 흐름도 (실제 동작)</strong> — 바닥 지도 위에 발생 시점 높이로 전투를 쌓고 입체·지도·연표로 시점을 전환합니다.",
            meta: "Three.js · 카메라 투영 전환 · 시공간 큐브(Space-Time Cube)",
            title: "같은 지역의 반복 교전을 시간 높이(Y축)로 풀어낸 3D 전투 흐름도",
            intro: "평면 지도에서는 같은 도시·해협에서 반복된 교전 마커가 한 자리에 포개지는 문제를 풀기 위해, 바닥 지도 위에 발생 순서 높이로 전투를 쌓아 흐름을 이은 화면입니다.",
            points: [
              {
                title: "한 화면 안의 <code>입체 3D ↔ 위(지도) ↔ 옆(연표)</code> 시점 전환",
                desc: "페이지를 옮기지 않고 카메라 각도·투영 전환만으로 입체 전선 흐름, 평면 지리 분포, 시간순 연표 보기를 즉시 오갈 수 있게 구현했습니다.",
              },
              {
                title: "단기 집중 교전과 다년 장기전의 높이 정규화",
                desc: "며칠간의 국지전부터 수년짜리 전쟁까지 기둥 높이가 화면 밖으로 튀거나 바닥에 붙지 않도록 사건 전체 기간 대비 상대 높이 스케일링을 직접 계산했습니다.",
              },
            ],
          },
          {
            tabLabel: "참여국 역할 · 정상 비교",
            img: "/shots/papyrus-event-actors.webp",
            alt: "2025 이란-이스라엘 12일 전쟁 참여국 역할 및 당시 수장 비교 화면",
            caption: "<strong>참여국 역할 분리와 당시 수장 비교 (클릭 시 확대)</strong> — 당사국을 <code>주도·중재·관찰·피해</code>로 나누고 당시 각국 정상을 나란히 비교합니다.",
            meta: "EventCountryRole · SovereignReign 기간 교차 조회",
            title: "참여국별 역할 분리와 그 시점 각국 정상의 자동 교차 비교",
            intro: "현대 국제 분쟁이나 과거 전쟁을 열면 참여국을 ‘주도 · 중재 · 관찰 · 피해’ 역할과 소속 인물로 나누어 보여주고, 사건 당시 각국 정상을 나란히 비교해 주는 화면입니다.",
            points: [
              {
                title: "사건 발생 시점 × 각국 재임 이력 교차 조회",
                desc: "사건마다 당시 대통령·총리를 수기로 중복 적어 넣지 않고, 참여국 외래키와 사건 일자를 각국 수반 재임 이력과 교차 조회해 그 시점의 정상을 자동 매칭했습니다.",
              },
              {
                title: "단순 ‘참전국’ 나열을 넘어선 역할·소속 맥락 구분",
                desc: "중재국·피해국까지 교전국처럼 섞여 보이지 않도록 국가별 참여 역할을 분리하고, 등장인물도 소속 국가·조직별로 묶어 입장을 바로 파악하게 구성했습니다.",
              },
            ],
          },
          {
            tabLabel: "상위 흐름 띠 · 개전 원장",
            img: "/shots/papyrus-event-wardecl.webp",
            alt: "동부전선 상위 흐름 띠 및 개전·참전 원장 화면",
            caption: "<strong>상위 흐름 띠와 개전·참전 원장 (클릭 시 확대)</strong> — 상위 전쟁 내 현재 위치(<code>11건 중 5번째</code>)와 기습·선전포고·동맹 참전을 기록합니다.",
            meta: "parentEventId · WarDeclaration · JPA default_batch_fetch_size (IN)",
            title: "큰 전쟁 속 현재 위치 흐름 띠와 다중 컬렉션 JPA 조회 최적화",
            intro: "개별 전투·작전을 읽을 때 상위 전쟁 전체에서 몇 번째 국면인지 상단 흐름 띠로 보여주고, 앞뒤 사건 이동과 선전포고·기습·동맹 참전 경위를 한눈에 확인하는 화면입니다.",
            points: [
              {
                title: "다중 컬렉션 <code>IN</code> 묶음 조회와 하위 정렬 버그 해결",
                desc: "하위 사건·참여국·인물·진영 등 여러 <code>@OneToMany</code> 컬렉션을 한 번에 <code>Fetch Join</code>할 때 발생하는 <code>MultipleBagFetchException</code>과 <code>N+1</code>을 배치 조회로 분리하고, 묶음 사건 하위 역순 정렬 버그를 바로잡았습니다.",
              },
              {
                title: "개전·참전 원장과 국가 전쟁사의 양방향 연동",
                desc: "선전포고·기습·조약 이행 등 참전 방식을 정규 원장으로 저장해 개별 국가 상세의 전쟁사 탭에서도 동일 데이터가 집계되도록 연결했습니다.",
              },
            ],
          },
          {
            tabLabel: "양측 전력 · 손실률",
            img: "/shots/papyrus-evidence.webp",
            alt: "양측 진영 동원 병력 및 손실률 나비형 비교 막대 그래프",
            caption: "<strong>양측 전력·손실률 나비형 그래프 (클릭 시 확대)</strong> — 동원 병력·손실률 우세 배수 자동 계산과 사료의 추정 하한선 범위를 구분해 표시합니다.",
            meta: "EventSide · ForceMetric · 사료 관측 수치 집계",
            title: "양측 진영 전력·손실률 나비형 비교와 상위 합산 누락 해결",
            intro: "대립한 두 진영의 동원 병력·장비·사상자 수와 손실률, 어느 쪽이 몇 배 우세했는지를 중앙 기준 나비형 막대그래프로 대조하는 화면입니다.",
            points: [
              {
                title: "대형 전쟁 상위 조망 API의 전력 집계 누락 수정",
                desc: "상위 전쟁 화면에서 하위 전투들의 전력을 합산할 때 특정 <code>진영·참여국 귀속</code> 수치가 빠지던 집계 버그를 추적해 바로잡았습니다.",
              },
              {
                title: "사료 출처별 추산치와 추정 하한선(<code>이상</code>) 분리 표기",
                desc: "기록마다 병력·피해 수치가 다른 역사·전쟁 데이터 특성을 반영해 단일 값 강제 대신 사료 근거별 관측 범위와 추정 하한선을 구분해 표현했습니다.",
              },
            ],
          },
          {
            tabLabel: "3층 인과 관계도",
            img: "/shots/papyrus-mindmap-3d.webp",
            alt: "3층 입체 사건 인과 관계도 화면",
            caption: "<strong>3층 입체 인과 관계도 (클릭 시 확대)</strong> — 바닥(하위 소속) · 공중 곡선(원인→결과) · 상단 위성(공통 인물·국가)으로 선 겹침을 분리했습니다.",
            meta: "Three.js · @xyflow/react · mindmap-3d.lib.ts",
            title: "하위 100여 건 사건의 선 겹침을 3단계로 고쳐 완성한 3층 인과도",
            intro: "수십~수백 개 세부 사건이 맞물린 큰 이슈에서 하위 소속 계층과 원인→결과 사슬, 여러 사건에 걸친 공통 인물을 함께 따라가는 관계도입니다.",
            points: [
              {
                title: "Force 그래프 폐기 → 시기 묶음 압축과 <code>‘연결만’</code> 기본 모드",
                desc: "Force 그래프는 인과선 없는 사건이 섬처럼 흩어지고, 100여 건 전체 평면 트리는 글자가 점처럼 작아지며 선이 중심을 관통했습니다. 소속 트리를 뼈대로 고정한 뒤 시기 묶음 접기와 <code>‘연결만’</code> 모드로 1차 가독성을 잡았습니다.",
              },
              {
                title: "바닥(소속) · 공중 곡선(인과) · 상단 위성(공통 인물) 3층 분리",
                desc: "평면 한 장의 선 교차 한계를 넘기 위해 <code>Three.js</code>로 높이를 3층으로 나누고 두 사건 사이의 최단 인과 경로 추적을 구현했습니다.",
              },
            ],
          },
        ],
      },
      {
        id: "genealogy",
        badge: "03",
        label: "인물 가계도·촌수 · 인간관계 조정",
        items: [
          {
            tabLabel: "인간관계 4축 · 시기별 조정",
            img: "/shots/papyrus-human-relations.webp",
            alt: "현대 인물 상세 및 인간관계 등록(일반/스승-제자, 친밀도 -2~+2, 신뢰·권력 비대칭 분리, 태그·근거 사건) 화면",
            caption: "<strong>현대 인물 상세 &amp; 인간관계 4축 조정 UI (클릭 시 확대)</strong> — 친밀·신뢰·권력·격식(<code>-2~+2</code>) 분리 조정, 쌍방/단방향 시점 및 근거 사건 연결을 지원합니다.",
            meta: "HumanRelation · RelationshipPhase · 중첩 인물 등록 모달",
            title: "친밀·신뢰·권력·격식 4축(-2~+2)과 시기별 변화를 다루는 인간관계 모델",
            intro: "혈연 밖 인맥을 단순 ‘동료·라이벌’ 한 단어로 묶지 않고, 관계의 온도·권력 비대칭·시간에 따른 변화까지 직접 조정하며 생애 연보와 연결하는 화면입니다.",
            points: [
              {
                title: "4개 축(<code>-2~+2</code>) 분리와 쌍방·단방향 시점 구분",
                desc: "스승–제자 계보(<code>MENTOR</code>)와 일반 관계를 나누고 <code>친밀도 · 신뢰도 · 권력 우위 · 격식</code>을 따로 조정해 <em>“친밀하지만 신뢰하지 않는 동맹”</em>이나 비대칭 견제 관계까지 표현했습니다.",
              },
              {
                title: "동지 → 정적 시기별 변화(<code>RelationshipPhase</code>)와 중첩 등록",
                desc: "관계가 바뀐 시기와 계기 사건을 기간별 스냅샷으로 남기고, 아직 DB에 없는 상대 인물은 화면 이탈 없이 중첩 모달로 즉시 생성·연결하며 생애 이동 지도·동시대 비교로 이어집니다.",
              },
            ],
          },
          {
            tabLabel: "다중 배우자·입양 가계도와 촌수",
            img: "/shots/papyrus-genealogy-multi.webp",
            alt: "다중 배우자 및 입양 가계도 화면",
            caption: "<strong>다중 배우자·입양 가계도와 복합 촌수 (클릭 시 확대)</strong> — 배우자별 자녀 분기선(♥), 입양 점선, ‘손자 · 양손자 · 2촌’이 자동 계산됩니다.",
            meta: "geometry.ts · kinship.ts · 단일 MySQL 세대 단위 IN 조회",
            title: "기성 트리를 걷어내고 직접 계산한 다중 혼인·입양 가계도와 복합 촌수",
            intro: "기준 인물을 중심으로 부모·다중 배우자·자녀 세대의 분기선과 입양 점선, 기준 인물 대비 호칭·촌수(‘아들 · 1촌’, ‘손자 · 양손자 · 2촌’)를 자동 산출해 펼치는 가계도입니다.",
            points: [
              {
                title: "하위 세대 폭 재귀 합산(<code>geometry.ts</code>)과 중복 조상 차단",
                desc: "<code>부모 1쌍</code>만 가정해 재혼·입양에서 선이 겹치던 기성 트리 대신 손자녀 세대 가로 폭을 재귀 합산해 분기선과 카드 축을 맞추고, 친족 혼인 중복 조상은 순환을 끊어 양쪽 위치 동시 강조로 풀었습니다.",
              },
              {
                title: "혈연·입양 복합 촌수 합성과 그래프 DB 없는 고정 쿼리",
                desc: "직계·방계·인척·입양 계보를 순서대로 합성해 두 관계를 나란히 표기하고, 별도 그래프 DB 추가 대신 세대 단위 <code>WHERE person_id IN (...)</code> 일괄 조회(최대 6회)와 메모리 <code>BFS</code>로 처리했습니다.",
              },
            ],
          },
        ],
      },
      {
        id: "ai-system",
        badge: "04",
        label: "입력 보조 AI · 서버 검증 · 보안",
        items: [
          {
            tabLabel: "초안 외래키 검증 · 보류 배너",
            img: "/shots/papyrus-event-form.webp",
            alt: "AI 초안 반영 및 미등록 인물·조직·근거 확인 배너 화면",
            caption: "<strong>AI 초안 반영 후 서버 검증 배너 (클릭 시 확대)</strong> — DB 정본과 일치하는 항목만 연결하고 애매한 항목은 상단 배너로 보류합니다.",
            meta: "KoreanNameSimilarity · HistoricalTransitionMatcher · @Transactional 분리",
            title: "원문 초안 추출 후 DB 실존 ID를 서버가 재검증하고 커넥션을 분리한 구조",
            intro: "기사·위키 원문으로 20여 개 등록 칸의 초안을 채우되, LLM 반환값을 바로 믿지 않고 서버 코드가 DB 정본과 대조해 확실한 외래키(ID)만 연결하는 화면입니다.",
            points: [
              {
                title: "동명이인(<code>김민수≠김민주</code>) · 부자(<code>Jr.</code>) · 동명 국가 서버 검증",
                desc: "영문·약칭·한글 자모 유사도로 찾되 3글자 이하 자모 유사 제외(<code>minLen=4</code>), 세대 접미어(<code>트럼프≠트럼프 Jr.</code>) 분리, 사건 연도와 국가 존속 기간 대조를 거치고 확신이 낮으면 상단 검토 배너로 보류합니다.",
              },
              {
                title: "<code>@Transactional</code> 밖 외부 호출 분리와 에러별 모델 자동 우회",
                desc: "<code>10~25초</code> 외부 호출을 트랜잭션 밖으로 빼 <code>HikariCP</code> 커넥션 고갈을 막고, 일일 한도(<code>60분</code>)·분당 혼잡(<code>90초</code>)·절단 응답(<code>5분</code>)별로 제외 시간을 나눠 대체 모델로 자동 전환했습니다.",
              },
            ],
          },
          {
            tabLabel: "빈 칸만 채우기 (덮어쓰기 차단)",
            img: "/shots/papyrus-gap-fill.webp",
            alt: "비어 있는 칸만 요청해 채우는 빈 칸 채우기 화면",
            caption: "<strong>빈 칸 동적 스키마 보호 (클릭 시 확대)</strong> — 이미 작성된 제목·개요는 요청 출력 키에서 제외해 기존 글 덮어쓰기를 원천 차단합니다.",
            meta: "AiEventGapFillService · 동적 responseSchema · YYYY-MM-DD 고정",
            title: "프롬프트 부탁 대신 비어 있는 칸만 응답 스키마로 조립해 덮어쓰기 차단",
            intro: "작성 중인 문서에서 빠진 항목만 보완할 때, 사람이 다듬어 둔 제목·개요를 AI가 재작성하지 못하도록 매 요청마다 응답 스키마를 동적으로 조립하는 기능입니다.",
            points: [
              {
                title: "비어 있는(<code>null</code>) 필드만 출력 키로 허용 &amp; 1클릭 되돌리기",
                desc: "<em>“기존 값은 유지하라”</em>는 지시만으로는 기존 글을 덮어쓰던 문제를 겪고, 이미 값이 있는 칸은 <code>responseSchema</code>에서 아예 뺀 뒤 반영 직후 1클릭 <code>되돌리기(Undo)</code>를 지원했습니다.",
              },
              {
                title: "날짜 정수 폭주에 의한 JSON 절단과 불필요한 경량 모델 강등 해결",
                desc: "연도를 <code>INTEGER</code>로 두자 긴 숫자 폭주로 JSON이 잘리고 모델 장애로 오인돼 경량 모델로 강등되던 문제를 <code>YYYY-MM-DD</code> 문자열 고정과 절단 응답(<code>422</code>) 분리로 해결했습니다.",
              },
            ],
          },
          {
            tabLabel: "실존 후보(E1~E60) 인과 제한",
            img: "/shots/papyrus-causal-ai.webp",
            alt: "SQL 후보(E1~E60) 제한 원인 사건 추천 화면",
            caption: "<strong>실존 후보 번호(<code>E1~E60</code>) 제한 인과 추천 (클릭 시 확대)</strong> — SQL로 추린 DB 실존 사건 번호 안에서만 원인·결과를 선택합니다.",
            meta: "AiEventCausalLinksService · SQL 인접 사건 사전 필터링",
            title: "없는 사건 창작을 막기 위해 DB 실존 후보(E1~E60) 번호만 고르는 인과 추천",
            intro: "현재 사건의 앞선 원인과 파생 결과를 추천받을 때, DB에 실제 등록된 사건으로만 외래키 링크가 즉시 이어지도록 후보 범위를 제한한 화면입니다.",
            points: [
              {
                title: "자유 텍스트 생성 차단 → SQL 실존 후보 번호(<code>E1~E60</code>) 선택",
                desc: "자유 생성으로 두자 그럴듯하지만 DB에 없는 사건명을 지어내 링크를 걸 수 없던 문제를 겪고, 호출 전 SQL로 국가·분야·시기가 인접한 실존 사건 최대 60건을 추려 번호와 인과 사유만 반환하게 제한했습니다.",
              },
              {
                title: "사유 검수 후 단건·일괄 인과 관계 즉시 연결",
                desc: "추천된 후보별 인과 설명과 신뢰도를 화면에서 대조한 뒤 원하는 항목만 골라 양방향 사건 관계(<code>EventRelation</code>)로 바로 저장할 수 있습니다.",
              },
            ],
          },
          {
            tabLabel: "참전 군부대 분리 편성",
            img: "/shots/papyrus-military-orbat.webp",
            alt: "일반 조직과 분리된 참전 군부대 편성 화면",
            caption: "<strong>정규 군부대(<code>MilitaryUnit</code>) 도메인 분리 (클릭 시 확대)</strong> — 일반 기업·기구와 섞이던 함대·사단을 별도 테이블로 분리해 진영에 배치합니다.",
            meta: "MilitaryUnit · MilitaryUnitMatcher · SideDeployedUnit",
            title: "일반 기업·국제기구 칸에 섞이던 함대·사단을 정규 군부대 테이블로 분리",
            intro: "전쟁·교전 기사에서 추출되는 함대·사단·군단을 일반 조직 목록과 분리해 소속 국가·군종·편제와 양측 교전 진영에 바로 배치하는 화면입니다.",
            points: [
              {
                title: "프롬프트 수정 대신 <code>MilitaryUnit</code> 스키마·테이블 분리",
                desc: "전쟁 기사를 넣을 때마다 <code>제7함대·제1보병사단</code>이 <code>UN·기업</code> 목록에 섞여 매번 수동 해제해야 했던 문제를 전용 테이블과 추출 필드 분리로 해결했습니다.",
              },
              {
                title: "국가 접두어 정규화로 타국 동명 사단 오연결 차단",
                desc: "여러 나라에 같은 번호가 존재하는 부대(<code>제1사단</code> 등)가 다른 나라 부대로 묶이지 않도록 소속 국가 접두어 정규화와 진영 매핑 규칙을 적용했습니다.",
              },
            ],
          },
          {
            tabLabel: "작업 게시판 · AI 통제 · 보안",
            img: "/shots/papyrus-dev-worklog.webp",
            alt: "개발 작업 게시판 dev-worklog 화면",
            caption: "<strong>개발 작업 게시판(<code>/dev-worklog</code> · 클릭 시 확대)</strong> — 기능 수정마다 설계 검토 문서와 변경 파일을 기록해 작업 맥락을 통제합니다.",
            meta: "/dev-worklog · CLAUDE.md · JUnit 5 · Fail-Closed 인증 · 전송 전 마스킹",
            title: "무분별한 코딩 AI 수정을 막는 작업 규칙과 외부 연동·공개 대비 보안 설계",
            intro: "기능 변경마다 설계 검토 문서와 수정 파일을 게시판에 기록해 맥락 유실을 막고, 외부 AI 호출과 공개 운영에 대비한 보안 기준을 함께 적용한 구조입니다.",
            points: [
              {
                title: "사전 설계 고정 · 공용 모달 규칙 통일 · 단위 회귀 검증",
                desc: "초기에 큰 화면을 한 번에 맡겼다가 기존 기능 누락과 모달 배경색 10종 난립을 겪은 뒤, 사전 설계 검토(<code>docs/*-review.md</code>) → <code>Flyway</code> 신규 스크립트 → 공용 모달 훅 → 작은 단위 <code>tsc · JUnit 5</code> 검증 원칙을 못 박았습니다.",
              },
              {
                title: "기본 차단(<code>Fail-Closed</code>) 인증과 외부 AI 민감정보 마스킹·경로 분리",
                desc: "조건 누락 시 통과되던 권한 검사를 기본 차단으로 바꾸고 토큰 단축(<code>30일→15분</code>)·리프레시 회수, 외부 AI 전송 전 연락처·비공개 민감정보 마스킹 필터, 조회 화면과 편집·AI 호출 API 경로 분리를 적용하고 있습니다.",
              },
            ],
          },
        ],
      },
    ],
  },

  bodumcare: {
    kicker: "실무 프로젝트 · ㈜엠게임 개발팀 대리 (2023.04 ~ 2025.11 · 2년 8개월)",
    title: "보듬케어 — 웹·모바일 장기요양 통합 SaaS 개편과 청구·인프라 설계",
    summary:
      "변경 이력 없이 DB 프로시저에 묶여 있던 PHP + React 단일 웹을 운영 중단 없이 NestJS · 통합 통신 SDK · Nx 모노레포 · K8s 구조로 전환한 요약입니다.",
    links: [
      { label: "보듬케어 8p 포트폴리오 PDF", href: "/docs/taeyoung-bodumcare-portfolio.pdf" },
      { label: "서비스 사이트 (bodumcare.com)", href: "https://www.bodumcare.com" },
    ],
    tabs: [
      {
        id: "roadmap",
        badge: "01",
        label: "DB 프로시저 버전 관리 → NestJS·Kysely",
        title: "변경 이력이 남지 않던 580여 개 DB 프로시저를 Git 코드로 관리한 뒤 NestJS · Prisma · Kysely로 전환",
        meta: "단일 루틴 파일(2.8만 줄) · mysqldump Diff · /api/v2 무중단 경로 분기 · NestJS · Prisma · Kysely<DB>",
        html: `
          <div class="cs-showcase">
            <div class="cs-shot-tabs" role="tablist" aria-label="보듬케어 프로시저 전환 및 플랫폼 화면">
              <button type="button" class="cs-shot-tab is-active">프로시저 통제 · 전환 3단계 구조</button>
              <button type="button" class="cs-shot-tab">전환 후 전체 플랫폼 아키텍처</button>
              <button type="button" class="cs-shot-tab">센터 통합 운영 ERP 웹</button>
              <button type="button" class="cs-shot-tab">현장 직원 · 보호자 · 재활 모바일 앱</button>
            </div>

            <figure class="cs-shot-slide">
              ${BODUMCARE_PROC_SVG}
              <figcaption><strong>데이터 접근 계층 3단계 전환</strong> — Git 밖 DB 프로시저를 단일 코드 파일과 매핑 명세로 먼저 끌어내 통제한 뒤 <code>Prisma · Kysely</code>로 이관했습니다.</figcaption>
            </figure>

            <figure class="cs-shot-slide" hidden>
              ${BODUMCARE_ARCH_SVG}
              <figcaption><strong>전환 후 멀티 앱 · 사내 Verdaccio · 물리 DB 3종 분리 · K8s 무중단 배포 아키텍처</strong></figcaption>
            </figure>

            <figure class="cs-shot-slide cs-fig" hidden>
              <a href="/shots/bodum-staff-erp.webp">
                <img src="/shots/bodum-staff-erp.webp" alt="보듬케어 센터 통합 운영 ERP 화면" decoding="async" />
              </a>
              <figcaption><strong>센터 통합 운영 ERP 웹 (클릭 시 확대)</strong> — 수급자 출결·돌봄 기록부터 건보공단 청구와 본인부담금 수납까지 이어지는 운영 화면입니다.</figcaption>
            </figure>

            <figure class="cs-shot-slide cs-fig" hidden>
              <a href="/shots/bodum-mobile-suite.webp">
                <img src="/shots/bodum-mobile-suite.webp" alt="보듬케어 현장 직원 및 보호자 모바일 앱 3종 화면" decoding="async" />
              </a>
              <figcaption><strong>현장 직원 · 보호자 · 재활 모바일 앱 (클릭 시 확대)</strong> — 현장 기록(<code>staff</code>), 보호자 소통(<code>protector</code>), 보행 재활(<code>TUG</code>)이 동일한 SDK 함수로 연동됩니다.</figcaption>
            </figure>
          </div>

          <ul class="cs-takeaways">
            <li><span class="cs-takeaway-num">01</span><div><strong>DB 속 블랙박스 프로시저의 4가지 문제</strong> — 580여 개 프로시저·함수가 Git 밖 DB 안에만 있어 <strong>전체에 무엇이 있는지·누가 언제 바꿨는지 알 수 없고 장애 시 롤백이 불가능</strong>했으며, 5자리 호출 코드 뒤에 숨어 컬럼 수정 시 깨지는 화면 추적 불가·개발/운영 DB 불일치·자동 테스트 불가 문제가 반복됐습니다.</div></li>
            <li><span class="cs-takeaway-num">02</span><div><strong>1차 해결 — 단일 루틴 파일(<code>2.8만 줄</code>)과 매핑 명세표로 형상관리 확보</strong> — 전 루틴 본문을 저장소 단일 파일(<code>create-if-not-exists-routines.ts</code>)과 반영 스크립트(<code>updateRoutines.ts</code>)로 끌어내 PR 리뷰·롤백과 로컬/운영 <code>mysqldump</code> Diff를 정착시키고, <code>화면 ↔ 호출코드 ↔ 프로시저명</code> 명세표를 만들어 영향 범위를 먼저 대조했습니다.</div></li>
            <li><span class="cs-takeaway-num">03</span><div><strong>2차 근본 전환 — <code>/api/v2</code> 무중단 <code>NestJS · Prisma · Kysely</code> 이관</strong> — 단일 파일 동시 수정 충돌과 SQL 문자열 오타 한계를 없애기 위해 기존 PHP와 <code>/api/v2</code>를 공존시키며 <code>NestJS</code>를 도입해, 일반 스키마·CRUD는 <code>Prisma</code>로, 복잡한 다중 조인·청구 집계는 <code>.prisma</code> 타입을 자동 생성해 쓰는 <code>Kysely</code> 코드와 테스트로 쪼개 옮겼습니다.</div></li>
          </ul>
        `,
      },
      {
        id: "nx-docker-pki",
        badge: "02",
        label: "통합 통신 SDK · Nx 모노레포 · 외주 배포",
        title: "앱별 통신 코드를 통일한 API SDK와 Nx 모노레포, 원클릭 로컬 세팅 및 외주 패키지 배포(Verdaccio)",
        meta: "@bodumcare/api-sdk (Nestia) · Nx 20 (^build · affected) · 사내 Verdaccio readonly · Windows 원클릭 관리 GUI",
        html: `
          <div class="cs-showcase">
            <div class="cs-shot-tabs" role="tablist" aria-label="SDK·Nx·로컬 관리 GUI 화면 전환">
              <button type="button" class="cs-shot-tab is-active">API SDK → Nx 통합 &amp; Verdaccio 구조</button>
              <button type="button" class="cs-shot-tab">윈도우 원클릭 로컬·DB 관리 GUI</button>
              <button type="button" class="cs-shot-tab">Nx 모노레포 &amp; 패키지 디렉터리</button>
            </div>

            <figure class="cs-shot-slide">
              ${BODUMCARE_SDK_NX_SVG}
              <figcaption><strong>통합 통신 SDK와 Nx 모노레포 설계 이유</strong> — 프론트마다 통신 코드를 따로 짜지 않고 SDK 함수만 호출하며, 서버 변경 시 전 앱 컴파일 검증이 연쇄 실행됩니다.</figcaption>
            </figure>

            <figure class="cs-shot-slide" hidden>
              ${BODUMCARE_GUI_SVG}
              <figcaption><strong>윈도우 원클릭 로컬·DB 관리 프로그램</strong> — hosts 도메인, 3개 물리 MariaDB·프로시저 시딩, 멀티 서버 기동·포트 감시, SDK 재생성을 버튼으로 처리합니다.</figcaption>
            </figure>

            <figure class="cs-shot-slide cs-fig" hidden>
              <a href="/shots/bodum-monorepo-tree.webp">
                <img src="/shots/bodum-monorepo-tree.webp" alt="Nx 단일 모노레포 apps 및 packages/verdaccio 디렉터리 구조" decoding="async" />
              </a>
              <figcaption><strong>Nx 모노레포 <code>apps/</code> · <code>packages/verdaccio/</code> 구조 (클릭 시 확대)</strong> — 코어 앱은 단일 저장소로 묶고 외주 공유 대상만 별도 패키지로 분리 발행합니다.</figcaption>
            </figure>
          </div>

          <ul class="cs-takeaways">
            <li><span class="cs-takeaway-num">01</span><div><strong>앱마다 제각각이던 통신 기술을 함수 하나로 통일한 <code>api-sdk</code></strong> — 웹(<code>Webpack·Next·Vite</code>)과 모바일(<code>RN</code>)마다 각자 <code>axios/fetch</code>·URL·DTO를 짜던 중복을 없애고, 서버 컨트롤러만 작성하면 호출 함수(<code>api.functional.*</code>)까지 자동 생성되는 <code>@bodumcare/api-sdk</code>만 호출해 개발하도록 통일했습니다.</div></li>
            <li><span class="cs-takeaway-num">02</span><div><strong>그래서 <code>Nx</code> 모노레포로 묶은 이유 &amp; 외주 코드 격리용 사내 <code>Verdaccio</code></strong> — 서버와 10개 앱을 <code>Nx</code> 의존성 그래프(<code>^build</code>)로 묶어 <strong>서버 API 수정 시 SDK 재생성과 전 클라이언트 컴파일 검증·<code>affected</code> 선별 빌드</strong>가 한 번에 돌게 했고, 모노레포 원본을 열 수 없는 외주사에는 사내 <code>Verdaccio</code> <code>readonly</code> 토큰으로 이 SDK와 공통 UI·린트만 배포했습니다.</div></li>
            <li><span class="cs-takeaway-num">03</span><div><strong>프로시저·3개 물리 DB 장벽을 푼 원클릭 윈도우 로컬 관리 GUI</strong> — <code>Prisma</code>로 생성 안 되는 잔여 프로시저(<code>DEFINER</code> 충돌)·3개 물리 MariaDB 볼륨 초기화·Windows <code>hosts</code> 도메인 10여 개 때문에 이틀 걸리던 환경 구축을 자동 시딩과 윈도우 관리 GUI로 묶어 당일 착수로 단축했습니다.</div></li>
          </ul>
        `,
      },
      {
        id: "backend-nhis",
        badge: "03",
        label: "독립 인증 · 재활 기기 DB · 청구 금액 검증",
        title: "4개 앱 독립 인증·메뉴 권한 분리, 외부 재활 기기 DB 연동 및 공단 청구 금액 자동 검증",
        meta: "Passport 멀티 JWT · Reflector 메뉴 가드 · 이종 물리 DB 매핑 · 건보공단 4종 동기화 · bills.spec.ts",
        html: `
          <div class="cs-showcase">
            <div class="cs-shot-tabs" role="tablist" aria-label="공단 연동 및 청구 검증 화면 전환">
              <button type="button" class="cs-shot-tab is-active">건보공단 4종 엑셀 양방향 연동</button>
              <button type="button" class="cs-shot-tab">고시 수가 · 실센터 청구 스냅샷 검증</button>
            </div>

            <figure class="cs-shot-slide cs-fig">
              <a href="/shots/bodum-nhis-sync.webp">
                <img src="/shots/bodum-nhis-sync.webp" alt="국민건강보험공단 업무포털 계약자 엑셀 연동 안내 화면" decoding="async" />
              </a>
              <figcaption><strong>건보공단(롱텀) 4종 서식 양방향 연동 (클릭 시 확대)</strong> — 오픈 API가 없는 공단 계약자·청구상세·급여계획·근무일정표의 구/신양식을 자동 판별해 동기화합니다.</figcaption>
            </figure>

            <figure class="cs-shot-slide cs-fig" hidden>
              <a href="/shots/bodum-suga-notice.webp">
                <img src="/shots/bodum-suga-notice.webp" alt="장기요양보험 등급·시간별 급여수가 및 월 한도액 초과 본인부담 기준 화면" decoding="async" />
              </a>
              <figcaption><strong>장기요양 수가·감경·한도초과 스냅샷 검증 (클릭 시 확대)</strong> — 실제 센터 케이스를 정답 스냅샷 통합 테스트(<code>bills.spec.ts</code>)로 묶어 매 배포마다 검증했습니다.</figcaption>
            </figure>
          </div>

          <ul class="cs-takeaways">
            <li><span class="cs-takeaway-num">01</span><div><strong>도메인 종속 파일 세션을 대체한 4개 앱 독립 JWT &amp; 메뉴 권한 가드</strong> — 보호자 앱·스마트 재활 기기·세무 파트너 웹·백오피스별 JWT 전략을 분리하고, 컨트롤러 <code>@MenuId</code> 메타데이터를 <code>Reflector</code>로 검사하는 가드로 계정별 메뉴 권한을 통제했습니다.</div></li>
            <li><span class="cs-takeaway-num">02</span><div><strong>스마트 측정 키오스크·인지/보행 재활 물리 DB 통합</strong> — 별도 물리 DB에 쌓이는 혈압·체온 키오스크, 인지 테이블, 보행 근력 평가(<code>TUG</code>) 기록을 센터 메인 DB 어르신 계정과 매핑해 간호 일지와 보호자 앱 리포트에 자동 반영했습니다.</div></li>
            <li><span class="cs-takeaway-num">03</span><div><strong>실운영 스냅샷 전수 대조로 출시 전 과다 청구 버그 차단</strong> — 타사 청구 결과와 실센터 수십 건을 스냅샷 테스트로 전수 대조해, 신양식 공단 서식에 추가된 기관 보전금(<code>이동서비스비·방역지원금</code>)이 어르신 본인부담금에 합산되던 오류를 출시 전 잡아냈습니다.</div></li>
          </ul>
        `,
      },
      {
        id: "cicd-k8s",
        badge: "04",
        label: "K8s 무중단 배포 · 법정 PDF · 개인정보 보호",
        title: "주간 90분 점검을 없앤 Jenkins·K8s 무중단 배포, 웹 빌드·법정 서식 PDF 개선 및 개인정보 보호",
        meta: "Jenkins 동적 파드 · BuildKit --secret · K8s RollingUpdate/CronJob · @react-pdf/renderer · AES-256-GCM",
        html: `
          <div class="cs-showcase">
            <div class="cs-shot-tabs" role="tablist" aria-label="배포·품질·벡터 PDF 화면 전환">
              <button type="button" class="cs-shot-tab is-active">7개월 정적 분석 감축 추이</button>
              <button type="button" class="cs-shot-tab">법정 서식 벡터 PDF 출력물</button>
              <button type="button" class="cs-shot-tab">번들 지연 로딩 분할 후</button>
              <button type="button" class="cs-shot-tab">개편 전 수동 배포 절차</button>
            </div>

            <figure class="cs-shot-slide cs-fig">
              <a href="/shots/bodum-static-log.webp">
                <img src="/shots/bodum-static-log.webp" alt="7개월간 매 배포마다 기록한 정적 분석 타입·린트 에러 감축 로그" decoding="async" />
              </a>
              <figcaption><strong>7개월간 매 배포마다 기록한 정적 분석 감축 로그 (클릭 시 확대)</strong> — 누적된 타입·린트 에러 약 1,700건을 배포마다 추적하며 단계적으로 줄였습니다.</figcaption>
            </figure>

            <figure class="cs-shot-slide cs-fig" hidden>
              <a href="/shots/bodum-vector-pdf.webp">
                <img src="/shots/bodum-vector-pdf.webp" alt="법정 서식 벡터 PDF 출력물" decoding="async" />
              </a>
              <figcaption><strong>법정 서식 벡터 PDF 전환 (클릭 시 확대)</strong> — <code>wkhtmltopdf</code> 좀비 프로세스와 직인 밀림이 반복되던 핵심 법정 서식 20종을 벡터 PDF 서버로 옮겼습니다.</figcaption>
            </figure>

            <figure class="cs-shot-slide cs-fig" hidden>
              <a href="/shots/bodum-bundle-after.webp">
                <img src="/shots/bodum-bundle-after.webp" alt="지연 로딩 분할 후 번들 트리맵" decoding="async" />
              </a>
              <figcaption><strong>로더 병목 측정 및 번들 분할 (클릭 시 확대)</strong> — <code>SpeedMeasurePlugin</code>으로 외부 패키지 재변환 병목을 찾아 제거하고 무거운 엑셀 모듈을 지연 분리했습니다.</figcaption>
            </figure>

            <figure class="cs-shot-slide cs-fig" hidden>
              <a href="/shots/bodum-deploy-before.webp">
                <img src="/shots/bodum-deploy-before.webp" alt="개편 전 수동 배포 매뉴얼 문서" decoding="async" />
              </a>
              <figcaption><strong>개편 전 주간 90분 점검·수동 배포 매뉴얼 (클릭 시 확대)</strong> — 수작업 비교·중지 배포를 Jenkins 동적 파드와 K8s 롤링 배포로 대체했습니다.</figcaption>
            </figure>
          </div>

          <ul class="cs-takeaways">
            <li><span class="cs-takeaway-num">01</span><div><strong>Jenkins 동적 파드 · 선행 Migrate Job · K8s 무중단 롤링 배포</strong> — <code>Nx affected</code>·BuildKit <code>--secret</code> 메모리 마운트·선행 마이그레이션 실패 시 자동 롤백을 구성하고, <code>maxUnavailable: 0</code>·<code>preStop</code> 종료 대기와 독립 <code>CronJob</code> 분리로 롤아웃 <code>502</code>와 중복 배치를 해결했습니다.</div></li>
            <li><span class="cs-takeaway-num">02</span><div><strong>측정 기반 웹 빌드 개선과 핵심 법정 서식 20종 벡터 PDF 전환</strong> — 로더별 시간 측정으로 웹 빌드 지연을 걷어내고, 가상 디스플레이(<code>wkhtmltopdf</code>) 좀비 프로세스를 일으키던 급여명세서·인건비 비율 등 핵심 서식 20종을 <code>@react-pdf/renderer</code> 벡터 PDF로 전환했습니다.</div></li>
            <li><span class="cs-takeaway-num">03</span><div><strong>어르신·종사자 민감 개인정보 보호 계층</strong> — 주민번호 <code>AES-256-GCM</code> 암호화·기본 마스킹, 어드민 <code>iron-session</code> 서버 쿠키 BFF, 감사로그 물리 DB 분리(90일 자동 파기), 비로그인 알림톡 명세서 <code>ULID</code> 및 5회 오류 잠금(<code>HTTP 429</code>)을 적용했습니다.</div></li>
          </ul>
        `,
      },
    ],
  },

  "bodumcare-biz": {
    kicker: "실무 프로젝트 · ㈜엠게임 단독 풀스택 구축 (2025.02 ~ 2025.11)",
    title: "보듬케어 비즈 — 사회복지 회계·세무 플랫폼, Java·Tomcat 인증 서버 및 W4C 정부 인증",
    summary:
      "회계·원천세·4대보험 백엔드와 세무 파트너 웹, Java·Tomcat 공동인증서 서버, 보건복지부 W4C 27개 공식 인증을 단독 구축한 요약입니다.",
    links: [
      { label: "보듬케어 8p 포트폴리오 PDF", href: "/docs/taeyoung-bodumcare-portfolio.pdf" },
      { label: "서비스 사이트 (bodumcare.com)", href: "https://www.bodumcare.com" },
    ],
    tabs: [
      {
        id: "biz-platform",
        badge: "01",
        label: "기관·세무대행 플랫폼 & 바로빌 연동",
        title: "요양기관·세무대행 통합 플랫폼(biz-api · partner) 단독 구축과 바로빌 3종 회계장부 자동화",
        meta: "NestJS · Prisma · React 19 (FSD) · @biz/api-sdk · 바로빌 SOAP 3종 연동",
        html: `
          <div class="cs-showcase">
            <div class="cs-shot-tabs" role="tablist" aria-label="보듬케어 비즈 화면 전환">
              <button type="button" class="cs-shot-tab is-active">비즈 통합 대시보드</button>
              <button type="button" class="cs-shot-tab">관·항·목·세목 계정과목 트리</button>
              <button type="button" class="cs-shot-tab">결의서 · 현금출납장 · 총계정원장</button>
            </div>

            <figure class="cs-shot-slide cs-fig">
              <a href="/shots/bodum-biz-dashboard.webp">
                <img src="/shots/bodum-biz-dashboard.webp" alt="보듬케어 비즈 통합 대시보드 화면" decoding="async" />
              </a>
              <figcaption><strong>보듬케어 비즈 통합 대시보드 (클릭 시 확대)</strong> — 인건비 의무 지출비율 검증, W4C 회계 전송, 원천세·4대보험 신고 현황을 한곳에서 관리합니다.</figcaption>
            </figure>

            <figure class="cs-shot-slide cs-fig" hidden>
              <a href="/shots/bodumcare-biz.webp">
                <img src="/shots/bodumcare-biz.webp" alt="관·항·목·세목 사회복지 계정과목 설정 화면" decoding="async" />
              </a>
              <figcaption><strong>사회복지 회계 계정과목 트리 (클릭 시 확대)</strong> — <code>관 → 항 → 목 → 세목</code> 위계에서 9자리 계정코드가 자동 조립됩니다.</figcaption>
            </figure>

            <figure class="cs-shot-slide cs-fig" hidden>
              <a href="/shots/bodum-biz-ledger.webp">
                <img src="/shots/bodum-biz-ledger.webp" alt="결의서·현금출납장·총계정원장 조회 및 출력 화면" decoding="async" />
              </a>
              <figcaption><strong>결의서 · 현금출납장 · 총계정원장 (클릭 시 확대)</strong> — 수집된 입출금 내역이 결의서 승인과 일괄 장부 출력으로 이어집니다.</figcaption>
            </figure>
          </div>

          <ul class="cs-takeaways">
            <li><span class="cs-takeaway-num">01</span><div><strong>예결산·전표·원천세·연말정산·4대보험 백엔드와 세무 파트너 웹 단독 구축</strong> — 외주 초기 프로토타입 이후 내재화를 전담해 백엔드(<code>biz-api</code>)와 다수 기관을 일괄 기장하는 세무 대행 웹(<code>partner</code>, React FSD + 사내 <code>Verdaccio</code> <code>@biz/api-sdk</code>)을 구축했습니다.</div></li>
            <li><span class="cs-takeaway-num">02</span><div><strong>오픈뱅킹 인허가·일정 리스크 사전 확인 후 바로빌 SOAP 3종 전환</strong> — 금융결제원 직연동의 전자금융 인허가 요건과 장기 심사 일정을 개발 전 확인해 바로빌 중계(계좌·세금계산서·현금영수증)로 선회함으로써 일정 지연 없이 상용 연동을 마쳤습니다.</div></li>
            <li><span class="cs-takeaway-num">03</span><div><strong>장기 소급 분할 수집과 거래 고유키 기반 중복 전표 차단</strong> — 1년 치 소급 기장 시 외부 API 기간 제한을 자동 분할 수집하고, 재조회 시 거래 고유키로 중복 생성을 막아 결의서·현금출납장·총계정원장 잔액 정합성을 유지했습니다.</div></li>
          </ul>
        `,
      },
      {
        id: "tomcat-cert",
        badge: "02",
        label: "Java 21 · Tomcat 11 공동인증 서버",
        title: "Node.js 런타임 제약을 해결하기 위해 구축한 Java 21 · Tomcat 11 공동인증서 서블릿 서버",
        meta: "Java 21 · Maven · Tomcat 11 (cert-manager.war) · JUSToolkit.jar + libUSToolkit.so · biz-api 연동",
        html: `
          <div class="cs-showcase">
            <figure class="cs-shot-slide cs-fig">
              <a href="/shots/bodum-pki-cert.webp">
                <img src="/shots/bodum-pki-cert.webp" alt="Java Tomcat 공동인증 보안툴킷 서버 모듈 설치 및 검수 확인서" decoding="async" />
              </a>
              <figcaption><strong>공동인증 보안툴킷 서버 모듈 설치·검수 확인서 (클릭 시 확대)</strong> — <code>JUSToolkit.jar</code> · <code>libUSToolkit.so</code> 전자서명 검증 및 기관별 <code>.pfx</code> 추출 모듈 구축 내역입니다.</figcaption>
            </figure>
          </div>

          <ul class="cs-takeaways">
            <li><span class="cs-takeaway-num">01</span><div><strong>Java/C 네이티브(<code>JNI</code>) 전용 인증 모듈을 위한 <code>Tomcat 11</code> 서버 분리</strong> — 인증기관 보안툴킷이 <code>NestJS(Node.js)</code>에서 로드할 수 없는 구조라, <code>Java 21 + Maven + Tomcat 11</code> 서블릿 컨테이너(<code>cert-manager.war</code>)를 별도 Docker 이미지로 직접 구축했습니다.</div></li>
            <li><span class="cs-takeaway-num">02</span><div><strong><code>CMS_VerifySignedData</code> 전자서명 검증 및 기관별 <code>.pfx</code> 격리 보관</strong> — 웹에서 전달된 서명 원문의 위변조를 검증한 뒤 기관별 격리 경로에 인증서를 저장·추출하는 디스패처 서블릿을 구현했습니다.</div></li>
            <li><span class="cs-takeaway-num">03</span><div><strong><code>biz-api</code> 비밀번호 암호화 및 복호화 권한 분리</strong> — 인증서 비밀번호와 만료 상태는 <code>biz-api</code>에서 랜덤 IV 기반 <code>AES</code>로 암호화 저장하고 일반 조회 API에서는 평문이 노출되지 않게 격리했습니다.</div></li>
          </ul>
        `,
      },
      {
        id: "w4c",
        badge: "03",
        label: "보건복지부 W4C 27개 표준연계 인증",
        title: "27개 정부 연계 SOAP 모듈 구축과 Fault XML 복원·ARIA-256 구현을 통한 공식 적합 인증",
        meta: "W4cService (27개 인터페이스) · ARIA-256 공백(0x20) 패딩 · 원시 Fault XML 파서 · /w4c/verify",
        html: `
          <div class="cs-showcase">
            <figure class="cs-shot-slide cs-fig">
              <a href="/shots/bodum-w4c-cert.webp">
                <img src="/shots/bodum-w4c-cert.webp" alt="보건복지부 W4C 표준연계 공식 검증 결과서 공문" decoding="async" />
              </a>
              <figcaption><strong>보건복지부 W4C 표준연계 공식 검증 결과서 (클릭 시 확대)</strong> — 예결산·결의서·원장·종사자·급여 등 27개 연계 테스트 전 항목 공식 ‘적합’ 인증을 획득했습니다.</figcaption>
            </figure>
          </div>

          <ul class="cs-takeaways">
            <li><span class="cs-takeaway-num">01</span><div><strong>회계·인사 27개 SOAP 연계 모듈과 사전 검증 API(<code>/w4c/verify</code>) 구축</strong> — 요양기관의 예결산·전표·원장·종사자·급여 데이터를 보건복지부 시스템으로 직접 전송하는 27개 인터페이스와 단건·일괄 사전 검증기를 단독 개발했습니다.</div></li>
            <li><span class="cs-takeaway-num">02</span><div><strong>삼켜지던 원시 <code>Fault XML</code> 복원 파서와 가이드 누락 필드 확정</strong> — 오류 응답 시 SOAP 라이브러리가 버리던 XML 본문을 직접 복원·파싱하고 사회보장정보원 담당자와 패킷을 대조해 문서에 누락된 필수 항목을 확정했습니다.</div></li>
            <li><span class="cs-takeaway-num">03</span><div><strong>정부 수신 규격에 맞춘 <code>ARIA-256</code> 공백(<code>0x20</code>) 패딩 직접 구현</strong> — 기본 <code>PKCS#7</code> 패딩 전송 시 발생하던 정부 서버 복호화 오류를 16바이트 공백 패딩 암·복호화기 구현으로 해결해 27개 전 항목 적합 판정을 받았습니다.</div></li>
          </ul>
        `,
      },
    ],
  },

  baraem: {
    kicker: "실무 프로젝트 · 바램인터렉티브 개발팀 대리 (2021.04 ~ 2022.07 · 1년 4개월 · 총 12건)",
    title: "바램인터렉티브 — 대학 취업지원 포털 · 다단계 수당 정산 쇼핑몰 · 바우처 노무·세무 ERP",
    summary:
      "Laravel(PHP) 기반으로 대학 통합 포털, 다단계 직급·수당 정산 쇼핑몰, 사회서비스 바우처 급여·법정수당 시뮬레이션 등 12건을 구축하고 주요 5건은 PM을 겸임했습니다.",
    links: [
      { label: "참여 프로젝트 이력 (1p PDF)", href: "/docs/taeyoung-project-history.pdf" },
      { label: "아쿠아리움 아라마루 (aramaruaquarium.com)", href: "https://aramaruaquarium.com" },
    ],
    tabs: [
      {
        id: "donga-university",
        badge: "01",
        label: "동아대 취업지원 포털 (예약·SSO·워크넷)",
        title: "스터디룸·비교과·상담 예약부터 학사 Oracle·SEED SSO, 워크넷 OpenAPI 역제안까지 (PM 겸임)",
        meta: "Laravel 8 · 고객사 PM 겸임 · 학사 Oracle 연동 · KISA SEED SSO · 워크넷 OpenAPI",
        html: `
          <div class="cs-showcase">
            <div class="cs-shot-tabs" role="tablist" aria-label="동아대학교 취업지원실 화면 전환">
              <button type="button" class="cs-shot-tab is-active">학생용 통합 포털 메인</button>
              <button type="button" class="cs-shot-tab">관리자 백오피스 · 19개 직무 알리미</button>
            </div>

            <figure class="cs-shot-slide cs-fig">
              <a href="/shots/baraem-donga-portal.webp">
                <img src="/shots/baraem-donga-portal.webp" alt="동아대학교 취업지원실 학생용 메인 포털 화면" decoding="async" />
              </a>
              <figcaption><strong>동아대학교 취업지원실 학생 포털 (클릭 시 확대)</strong> — 스터디룸 예약, 상담·비교과 접수, 외부 취업 제휴(잡플래닛·위포트·에듀스 AI 자소서·토익 할인) 및 워크넷 진로·채용 연동 화면입니다.</figcaption>
            </figure>

            <figure class="cs-shot-slide cs-fig" hidden>
              <a href="/shots/baraem-donga-admin.webp">
                <img src="/shots/baraem-donga-admin.webp" alt="동아대학교 취업지원실 관리자 백오피스 화면" decoding="async" />
              </a>
              <figcaption><strong>취업지원실 관리자 백오피스 (클릭 시 확대)</strong> — 19개 관심 직무 기반 ‘학생 알리미’, 스터디룸 휴관·노쇼 제어, 허용 IP 접근 통제 및 감사 로그 화면입니다.</figcaption>
            </figure>
          </div>

          <ul class="cs-takeaways">
            <li><span class="cs-takeaway-num">01</span><div><strong>스터디룸 공간 예약(동반 학번·노쇼 제재) &amp; 비교과 5단계 대기접수</strong> — 동반 이용 학생 학번 매핑으로 시간대 중복을 막고 주 2회 상한·노쇼 2회 자동 차단과, 정원 마감 시 대기접수로 자동 전환되는 5단계 모집 상태·달력 연동을 구현했습니다.</div></li>
            <li><span class="cs-takeaway-num">02</span><div><strong>교내 포털 <code>KISA SEED</code> 암호화 SSO · 학사 Oracle 연동 · 보안 점검 통과</strong> — SSO 학번 복호화 및 학사 DB 연동, 중복 로그인 방지·10분 자동 로그아웃, 관리자 허용 IP 제한과 전 메뉴 접근 감사 로그를 구축해 대학 보안 자율점검을 통과했습니다.</div></li>
            <li><span class="cs-takeaway-num">03</span><div><strong>워크넷 OpenAPI 명세 전수 대조 역제안 &amp; 19개 직무 ‘학생 알리미’</strong> — 민간 유료 포털 수준을 원하던 학교 측에 공개 워크넷 API 실제 응답 항목을 전수 대조해 자체 구현(채용·직업·60여 개 학과 매핑)과 외부 위임 범위를 역제안해 일정을 맞췄습니다.</div></li>
          </ul>
        `,
      },
      {
        id: "rencu-settlement",
        badge: "02",
        label: "렌쿠 다단계 쇼핑몰 · 직급별 수당 정산",
        title: "가전 렌탈·일시불 다단계 판매 쇼핑몰의 4단계 직급 승격과 추천 라인별 수수료 분배",
        meta: "Laravel (PHP) · MariaDB · 추천·소속 계보 트리 · 직급별 차액/성과금 분배 · 주민번호 비식별화",
        html: `
          <div class="cs-showcase">
            <figure class="cs-shot-slide cs-fig">
              <a href="/shots/baraem-rencu-settlement.webp">
                <img src="/shots/baraem-rencu-settlement.webp" alt="렌쿠 다단계 등급별 판매원 실적 및 렌탈·일시불 수수료 집계 화면(테스트 계정)" decoding="async" />
              </a>
              <figcaption><strong>렌쿠(<code>rencu</code>) 직급별 산하 실적·수수료 집계 화면 (테스트 계정 · 클릭 시 확대)</strong> — 산하 직급별 인원, 렌탈/일시불 매출, 개인 수수료와 상위 팀 실적을 분리 집계하고 건별 주문서까지 추적합니다.</figcaption>
            </figure>
          </div>

          <ul class="cs-takeaways">
            <li><span class="cs-takeaway-num">01</span><div><strong>4단계 직급(<code>VIP → MVG → LENITH → AVENUEL</code>) 복합 승격 판정</strong> — 개인 누적 판매, 직접 모집한 하위 직급자 수, 당월 유지 실적, <code>월 팀 100건 이상 5개월 연속 유지</code> 조건을 함께 계산해 승격 여부와 미달 사유를 판정했습니다.</div></li>
            <li><span class="cs-takeaway-num">02</span><div><strong>상품·약정 × 상·하위 직급 계보 조합별 다단계 수수료 분배</strong> — 주문 건마다 상위 직급 라인 구성에 따라 판매원 직접 수당(<code>58~97%</code>), 직계 모집 프로모션(<code>10%</code>), 중간 직급 차액, 최상위 팀 총수수료 <code>5%</code> 성과금이 나뉘어 정산되게 구현했습니다.</div></li>
            <li><span class="cs-takeaway-num">03</span><div><strong>타 라인 매출 노출 권한 버그 차단 &amp; 수수료 정책 이력 분리</strong> — 같은 그룹 코드 내 옆 라인 매출이 보이던 버그를 본인 하위 계보 트리 필터링으로 차단하고, 요율 개정 시 과거 정산이 바뀌지 않도록 시점별 요율 분리와 주민번호 비식별화를 적용했습니다.</div></li>
          </ul>
        `,
      },
      {
        id: "finecare-ilgada-pm",
        badge: "03",
        label: "일가다(바우처 급여·법정수당) · 파인케어",
        title: "사회서비스 바우처 원장 기반 법정제수당 시뮬레이션(일가다)과 세무 기장 ERP(파인케어)",
        meta: "Laravel (PHP) · MariaDB · 42개 급여 조건 & 73개 산식 명세 · 바우처 원장 파싱 · 노무 자문사 검증",
        html: `
          <div class="cs-showcase">
            <div class="cs-shot-tabs" role="tablist" aria-label="일가다 정산 구조 및 수행 사이트 전환">
              <button type="button" class="cs-shot-tab is-active">일가다 바우처 급여·법정제수당 파이프라인</button>
              <button type="button" class="cs-shot-tab">아쿠아리움 아라마루 (PM · 개발)</button>
            </div>

            <figure class="cs-shot-slide">
              ${BARAEM_ILGADA_SVG}
              <figcaption><strong>일가다 4단계 정산 파이프라인</strong> — 노무 자문사와 42개 급여 조건의 연쇄 영향도와 73개 산식을 사전 확정한 뒤 코드로 구현했습니다.</figcaption>
            </figure>

            <figure class="cs-shot-slide cs-fig" hidden>
              <a href="/shots/baraem-aramaru.webp">
                <img src="/shots/baraem-aramaru.webp" alt="아쿠아리움 아라마루 실제 운영 사이트 화면" decoding="async" />
              </a>
              <figcaption><strong>아쿠아리움 아라마루 (<code>aramaruaquarium.com</code> · 클릭 시 확대)</strong> — 고객사 PM 및 프로그램 개발·퍼블리싱을 맡아 현재도 운영 중인 서비스입니다.</figcaption>
            </figure>
          </div>

          <ul class="cs-takeaways">
            <li><span class="cs-takeaway-num">01</span><div><strong>바우처 구·신규 원장 호환 파싱과 국비·지방비 중복 일수 처리</strong> — 단말기 개편 전후 원장 양식을 함께 파싱하고, 같은 날 국비와 시도·시군구비 병행 제공 시 총일수 중복은 빼되 지방비 일수가 <code>0일</code>로 묻히지 않도록 우선순위 포섭 규칙과 과오반납 차감을 구현했습니다.</div></li>
            <li><span class="cs-takeaway-num">02</span><div><strong>자정 경계 야간(<code>22~06시</code>)·휴일 시간 절단과 공휴일 4분기 시뮬레이션</strong> — <code>휴일 21시~익일 04시</code> 등 일자 경계 근무를 시간대별로 잘라 합산하고, 유급휴일 근무계획표 대조(<code>근무↔미근무</code> 4분기)·주휴·1년 미만/이상 연차를 반영해 바우처 지급액 대비 법정제수당 차액과 사업주 수익을 산출했습니다.</div></li>
            <li><span class="cs-takeaway-num">03</span><div><strong>세무 기장 ERP(<code>파인케어</code>) 외 12건 완수 → 보듬케어·비즈의 토대</strong> — 급여 조건별 연쇄 영향 항목·반올림 기준을 자문사와 먼저 확정하며 세무 서식 ERP(<code>파인케어</code>), <code>동아대 발전기금</code> 등 12건을 구축한 경험이 이후 장기요양 청구·회계 플랫폼 설계의 밑바탕이 됐습니다.</div></li>
          </ul>
        `,
      },
    ],
  },

  "mgame-platforms": {
    kicker: "실무 프로젝트 · ㈜엠게임 병행 플랫폼 & ㈜핑고 커머스 백엔드 (2023.04 ~ 2026.07)",
    title: "누미네 마켓플레이스 · 쿠스 · 핑고",
    summary: "게임 아이템 코인 마켓플레이스(누미네), LLM 웹소설·채팅(쿠스), 쇼핑 커머스(핑고) 백엔드 구축 요약입니다.",
    links: [{ label: "누미네 마켓플레이스 (market.numine.io)", href: "https://market.numine.io/games" }],
    tabs: [
      {
        id: "numine-market",
        badge: "01",
        label: "마켓플레이스 · LLM · 커머스 백엔드",
        title: "누미네 마켓플레이스·지갑, 쿠스(LLM 웹소설·채팅), 핑고(커머스) 서버 API 개발",
        meta: "TypeScript · NestJS · Prisma · MariaDB · LLM API",
        html: `
          <div class="cs-showcase">
            <figure class="cs-shot-slide cs-fig">
              <a href="/shots/mgame-numine-items.webp">
                <img src="/shots/mgame-numine-items.webp" alt="누미네 마켓플레이스 실시간 아이템 매물 및 시세 화면" decoding="async" />
              </a>
              <figcaption><strong>누미네 마켓플레이스 거래소 화면 (클릭 시 확대)</strong> — 실시간 아이템 매물·시세 조회 및 모바일 지갑 연동 거래를 제공합니다.</figcaption>
            </figure>
          </div>
          <ul class="cs-takeaways">
            <li><span class="cs-takeaway-num">01</span><div><strong>누미네 마켓플레이스 및 지갑 (2024.04 ~ 2024.06)</strong> — 게임별 아이템 매물 등록·시세 조회·거래 체결 API와 모바일 지갑 계정·입출금 동기화 백엔드를 개발했습니다.</div></li>
            <li><span class="cs-takeaway-num">02</span><div><strong>쿠스 (2023.04 ~ 2024.04)</strong> — 작품 세계관·캐릭터 설정 관리 및 외부 LLM API 연동 소설 이어쓰기·채팅 백엔드를 구축했습니다.</div></li>
            <li><span class="cs-takeaway-num">03</span><div><strong>핑고 (개발팀 팀장 · 2026.05 ~ 2026.07 · 회사 폐업)</strong> — 쇼핑 커머스 플랫폼의 회원·상품 카탈로그·주문 처리 백엔드 API 설계 및 개발을 총괄했습니다.</div></li>
          </ul>
        `,
      },
    ],
  },

  "busan-ibc": {
    kicker: "실무 프로젝트 · 부산인터넷방송국 개발팀 주임 (2019.12 ~ 2021.03 · 총 23건)",
    title: "부산인터넷방송국 — 웹/어드민(16건) 및 네이티브 안드로이드 앱(7건)",
    summary: "숙박 예약·여행 견적·쇼핑몰·구형 DB 이관 웹 16건과 Google Play 출시 네이티브 안드로이드 앱 7건 구축 요약입니다.",
    links: [{ label: "참여 프로젝트 이력 (1p PDF)", href: "/docs/taeyoung-project-history.pdf" }],
    tabs: [
      {
        id: "web-reservation-erp",
        badge: "01",
        label: "웹·어드민 16건 & 안드로이드 앱 7건",
        title: "업종별 예약·견적·커머스 웹 구축과 결제·통신 연동 네이티브 안드로이드 앱 개발",
        meta: "Java · Android SDK · PHP · Go · MariaDB · Google Play 출시",
        html: `
          <div class="cs-showcase">
            <figure class="cs-shot-slide cs-fig">
              <a href="/shots/busan-cidi.webp">
                <img src="/shots/busan-cidi.webp" alt="부산 동의대 IT융합부품연구소 실제 운영 화면" decoding="async" />
              </a>
              <figcaption><strong>부산 동의대 IT융합부품연구소 (<code>cidi.re.kr</code> · 클릭 시 확대)</strong> — 연구소 웹 및 자료·공지 백오피스 구축 화면입니다.</figcaption>
            </figure>
          </div>
          <ul class="cs-takeaways">
            <li><span class="cs-takeaway-num">01</span><div><strong>예약·견적·커머스·데이터 이관 웹 (16건)</strong> — 여행 견적(<code>여명여행</code>), 숙박 예약(<code>이화동·캠핑칸</code>), 쇼핑몰(<code>자연아 놀자</code>), 구형 DB 마이그레이션(<code>부산 청년두드림</code>), 장학회 기부금 관리 등을 구축했습니다.</div></li>
            <li><span class="cs-takeaway-num">02</span><div><strong>네이티브 안드로이드 앱 및 결제·통신 API (7건)</strong> — 외주 수탁 <code>유니페이</code> 결제·통신 모듈을 비롯해 <code>전북 건설기계부품연구원</code>, <code>부산외대 디지털스토리</code> 등 Google Play 출시 앱 7건을 개발했습니다.</div></li>
          </ul>
        `,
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
    const subTabsHtml =
      items.length > 1
        ? `<div class="cs-shot-tabs" role="tablist" aria-label="세부 화면 및 설계 전환">
            ${items
              .map(
                (it, idx) =>
                  `<button type="button" class="cs-shot-tab${idx === 0 ? " is-active" : ""}" role="tab" aria-selected="${idx === 0}" data-item-idx="${idx}">${it.tabLabel}</button>`
              )
              .join("")}
          </div>`
        : "";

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
