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
    <text x="856" y="156" font-size="9.8" fill="#334155">5. 파드 무중단 순차 교체 배포</text>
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
    <text x="344" y="74" font-size="10.0" fill="#1E293B">· staff(Webpack/RN) · protector(RN) · partner(Vite) · website(Next)</text>
    <text x="344" y="95" font-size="10.0" fill="#1E293B">· 의존성 순서 자동 빌드로 서버 API 스펙이 바뀌면</text>
    <text x="344" y="114" font-size="10.0" font-weight="700" fill="#334687">  SDK 재생성 → 의존 프론트·앱 컴파일 에러가 배포 전 즉시 검출</text>
    <text x="344" y="136" font-size="10.0" fill="#1E293B">· 변경 영향이 있는 앱만 골라 빌드·테스트해 배포 시간 단축</text>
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
    kicker: "개인 프로젝트 · 1인 기획 · 데이터 모델링 · 풀스택 개발 (2025.12 ~ 진행 중)",
    title: "Papyrus — 사건·국가·인물·조직을 시간과 관계로 엮은 아카이브",
    summary:
      "국가·사건·인물·조직의 관계형 데이터 모델링과 시공간 시각화, 서버 검증 기반 입력 보조 AI 및 보안 설계를 4개 주제로 정리했습니다.",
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
            caption: "<strong>시대별 3D 지구본 (실제 동작)</strong> — 연도 슬라이더를 움직이면 그 시기 각 나라의 사건 기둥과 지역 간 연결선이 표시됩니다.",
            meta: "Three.js · d3-geo (world-atlas) · chrono-globe.lib.ts",
            title: "연도 구간별 세계 사건을 펼치는 3D 지구본과 수도 마커 겹침 해결",
            intro: "연도 슬라이더로 시점을 고르면 그 시기 각 나라에서 일어난 사건 기둥과 지역 간 연결선이 지구본 위에 한꺼번에 올라오는 탐색 화면입니다.",
            points: [
              {
                title: "세부 도시 좌표가 아직 없는 사건의 3단계 보완",
                desc: "위경도가 아직 입력되지 않은 사건이 지도에서 빠지지 않도록 <code>당시 국가 수도 → 현대국가 중심 → 소속 상위 사건 좌표</code> 순으로 자리를 찾아 찍어 주도록 했습니다.",
              },
              {
                title: "수도 한 점에 기둥이 포개지던 문제를 고정 각도(<code>137.5°</code>) 나선으로 해결",
                desc: "수도로 좌표를 메웠더니 서울·워싱턴 한 점에 사건 기둥 수십 개가 겹쳐 클릭할 수 없었습니다. <code>Math.random</code>으로 흩뿌리면 새로고침마다 위치가 바뀌어, 고정 각도 나선 간격을 주어 항상 같은 자리를 유지하며 펼쳐지게 풀었습니다.",
              },
            ],
          },
          {
            tabLabel: "수장 지도 · 통치 비교",
            img: "/shots/papyrus-reign-compare.webp",
            alt: "1918년 수장 지도 및 하단 16개국 동시 통치·교전·동맹 비교표 화면",
            caption: "<strong>수장 지도와 동시 통치 비교표 (클릭 시 확대)</strong> — 선택한 해 각국 정상·재임 연차와 교전(적색)·동맹(청색) 관계를 한 표에서 비교합니다.",
            meta: "Leaflet · Polity · SovereignReign · MySQL (start_year, end_year) 인덱스",
            title: "선택한 해의 각국 정상·전쟁·동맹 비교와 시대별 동명 국가 분리",
            intro: "나라별 문서를 일일이 열지 않아도 선택한 해에 누가 각국을 이끌었고 어느 나라끼리 전쟁·동맹 중이었는지 지도와 표로 나란히 비교하는 기능입니다.",
            points: [
              {
                title: "이름은 같아도 시대가 다른 나라를 존속 연도로 분리",
                desc: "처음엔 국가 코드 하나로 묶으려 했으나 1950년 기사의 ‘러시아(소련)’와 현대 ‘러시아 연방’이 섞였습니다. 국가마다 존속 기간(<code>startYear~endYear</code>)을 두어 선택한 해에 실제 존재했던 나라와 재임 정상만 올라오게 고쳤습니다.",
              },
              {
                title: "영토가 옮겨간 나라의 대수 유지와 연도 조회 인덱스",
                desc: "중화민국처럼 관할 영토가 대륙에서 대만으로 바뀐 나라는 두 행으로 쪼개면 총통 대수가 끊겨서, 국가 본체는 하나로 두고 ‘영토 연결 테이블’ 쪽에 기간을 달았습니다. 연도 이동 시 바로 응답하도록 <code>(start_year, end_year)</code> 복합 인덱스도 함께 걸었습니다.",
              },
            ],
          },
          {
            tabLabel: "정부 · 내각 · 부처",
            img: "/shots/papyrus-government-era.webp",
            alt: "트럼프 2기 행정부부터 20세기 내각까지 이어지는 정부·내각·부처 화면",
            caption: "<strong>정부 · 내각 · 중앙부처 아카이브 (클릭 시 확대)</strong> — 현대 행정부부터 과거 내각까지 재임 막대, 각료 구성, 재임 중 사건이 이어집니다.",
            meta: "Spring Data JPA · React Router Layout Route · 역방향 조회 60건 상한",
            title: "역대 행정부·내각·부처 통합 아카이브와 Layout Route · 대량 조회 분리 설계",
            intro: "트럼프 2기 행정부 같은 현대 내각부터 과거 내각까지 역대 수반의 재임 기간, 각료 구성, 중앙부처 변천, 재임 중 일어난 사건을 한 화면에서 이어 보는 아카이브입니다.",
            points: [
              {
                title: "국가 교체와 헌정·정권 교체를 분리한 대수·계보 모델링",
                desc: "왕조·국가 자체가 바뀐 교체와 같은 나라 안의 정권 교체를 구분해 모델링해서, 연표에서 ‘제몇 대 대통령·총리’를 이어 셀지 새로 시작할지 기준이 어긋나지 않게 설계했습니다.",
              },
              {
                title: "13개 하위 탭 고정 레이아웃 분리와 역방향 대량 조회(<code>60건</code>) 상한 설계",
                desc: "국가 상세의 13개 하위 도메인 탭을 전환할 때 상단 요약 헤더가 재마운트되지 않도록 <code>Layout Route</code>로 계층을 분리하고, 관련 사건·인물이 수백 건씩 몰리는 역방향 조회는 대표 <code>60건</code> 조회와 전체 건수(<code>count</code>) 쿼리를 분리해 응답 지연을 막았습니다.",
              },
            ],
          },
          {
            tabLabel: "정당 이념 · 계보",
            img: "/shots/papyrus-party-detail.webp",
            alt: "정당 이념 스펙트럼 및 존속기간·선거·내각·계보 연결 화면",
            caption: "<strong>정당 · 정치 세력 계보 (클릭 시 확대)</strong> — 이념 스펙트럼과 참여 선거·내각, 당명 변경과 합당·분당 계보를 함께 보여줍니다.",
            meta: "PoliticalParty · PartyAlias · PartyTransition",
            title: "단순 당명 변경과 합당·분당을 구분해 이어 주는 정당 계보",
            intro: "정당의 이념 위치와 참여 선거·배출 내각은 물론, 이름이 자주 바뀌고 합쳐졌다 갈라지는 정당 계보를 시간순으로 따라가는 화면입니다.",
            points: [
              {
                title: "이름만 바꾼 경우와 실제 합당·분당을 다른 테이블로 분리",
                desc: "당명만 바꾼 경우까지 새 정당으로 만들면 역대 선거·내각 기록이 뚝 끊깁니다. 같은 정당의 기간별 이름 이력 테이블(<code>Alias</code>)과 실제 당이 합쳐지거나 갈라진 계보 테이블(<code>Transition</code>)을 따로 두어 풀었습니다.",
              },
              {
                title: "인물 당적에도 기간을 두어 당시 소속 정당 표시",
                desc: "정치인의 당적이 바뀐 이력도 기간으로 저장해, 특정 선거에 출마하거나 내각에 들어갔을 때 어느 정당 소속이었는지 그 시점 기준으로 맞게 나오도록 연결했습니다.",
              },
            ],
          },
          {
            tabLabel: "조약 · 협약 원장",
            img: "/shots/papyrus-treaties.webp",
            alt: "조약 및 국제협약 원장 표 화면",
            caption: "<strong>조약 · 국제협약 목록 (클릭 시 확대)</strong> — 체결 당사국, 발효·파기 상태, 세부 조항과 앞뒤 사건이 양방향으로 이어집니다.",
            meta: "Treaty · TreatyParticipant · TerritoryTransfer",
            title: "당사국·발효 상태와 앞뒤 전쟁·영토 변화를 양방향으로 잇는 조약 관리",
            intro: "동맹·강화·무역 조약의 체결 당사국과 발효·파기 상태, 주요 조항을 정리하고, 조약을 낳은 앞선 전쟁과 파기 뒤 벌어진 후속 사건으로 바로 건너갈 수 있는 화면입니다.",
            points: [
              {
                title: "본문 줄글에 묻히던 영토 이전과 조약을 별도 테이블로 분리",
                desc: "전쟁 결과 어느 땅이 넘어갔고 무슨 조약이 맺어졌는지를 줄글 설명에만 적어 두면 나라별 집계에 쓸 수 없어 별도 테이블로 떼어냈습니다. 덕분에 국가 상세의 <code>조약 · 영토 변천</code> 탭과 사건 화면 양쪽에서 함께 조회됩니다.",
              },
              {
                title: "발효·탈퇴 연도에 맞춰 세계 정세 지도의 동맹선 표시",
                desc: "참여국별 서명·발효·탈퇴 시점을 기록해 두어, 특정 연도의 정세 지도를 열었을 때 그해에 실제로 유효했던 동맹·협약 관계선만 그려지게 연결했습니다.",
              },
            ],
          },
          {
            tabLabel: "핵심 테이블 구조",
            svg: PAPYRUS_ERD_SVG,
            caption: "<strong>핵심 도메인 외래키 연결 구조</strong> — 국가·사건·인물·조직을 기간과 역할이 있는 관계형 테이블로 엮었습니다.",
            meta: "MySQL 8 · Spring Data JPA · Flyway · docs/*-review.md",
            title: "여러 시각화 화면이 함께 쓰는 관계형 DB 스키마 설계 방식",
            intro: "지도용 데이터, 가계도용 JSON을 화면마다 따로 만들지 않고, 국가·사건·인물·조직을 기간과 역할이 달린 외래키(ID)로 묶어 둔 중심 테이블 구조입니다.",
            points: [
              {
                title: "컬럼이나 JSON부터 덧붙이지 않고 시간 변화 여부부터 구분",
                desc: "새 기능을 넣을 때 급하게 컬럼부터 늘리지 않고, 시간에 따라 이력이 남는 값인지 다른 테이블과 ID로 이어질 대상인지를 먼저 따져 설계 메모(<code>docs/*-review.md</code>)로 정리한 뒤 <code>Flyway</code>로 반영했습니다.",
              },
              {
                title: "한 번 연결한 데이터로 지도·가계도·인과도·비교표를 함께 표시",
                desc: "사건·인물·국가를 외래키로 한 번 정확히 이어 두면 3D 지구본, 수장 비교표, 가계도, 인과 관계도, 전력 비교 차트가 같은 데이터를 함께 읽어 화면마다 내용이 달라지는 일을 막았습니다.",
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
            caption: "<strong>지도·시간축 3D 전투 흐름도 (실제 동작)</strong> — 바닥 지도 위에 발생 순서 높이로 전투를 쌓고 입체·지도·연표로 시점을 바꿉니다.",
            meta: "Three.js · 카메라 시점 전환 · 시공간 큐브(Space-Time Cube)",
            title: "같은 지역에서 반복된 교전을 시간 높이로 구분한 3D 전투 흐름도",
            intro: "평면 지도에서는 같은 도시나 해협에서 여러 달 동안 주고받은 전투 마커가 한 자리에 겹쳐 순서를 알기 어렵습니다. 바닥 지도 위에 시간 높이(Y축)로 전투를 쌓아 전선 이동이 보이게 만든 화면입니다.",
            points: [
              {
                title: "한 화면에서 <code>입체 보기 ↔ 위(지도) ↔ 옆(연표)</code> 시점 전환",
                desc: "다른 화면으로 오갈 필요 없이 카메라 각도와 투영 전환만으로 입체 전투 흐름, 위에서 본 평면 지도, 옆에서 본 시간순 연표를 바로 넘나들 수 있게 만들었습니다.",
              },
              {
                title: "짧은 전투와 몇 년짜리 전쟁 모두 보기 좋게 높이 비율 조정",
                desc: "며칠 동안 집중된 교전과 수년짜리 장기전 모두 기둥이 화면 밖으로 치솟거나 바닥에 납작하게 붙지 않도록 전체 기간 대비 높이 비율을 직접 계산해 맞췄습니다.",
              },
            ],
          },
          {
            tabLabel: "참여국 역할 · 정상 비교",
            img: "/shots/papyrus-event-actors.webp",
            alt: "2025 이란-이스라엘 12일 전쟁 참여국 역할 및 당시 수장 비교 화면",
            caption: "<strong>참여국 역할 분리와 당시 수장 비교 (클릭 시 확대)</strong> — 당사국을 <code>주도·중재·관찰·피해</code>로 나누고 당시 각국 정상을 나란히 보여줍니다.",
            meta: "EventCountryRole · SovereignReign 기간 교차 조회",
            title: "참여국 역할을 나누고 사건 당시 각국 정상을 나란히 비교",
            intro: "현대 국제 분쟁이나 과거 전쟁을 열면 참여국을 ‘주도 · 중재 · 관찰 · 피해’ 역할과 소속 인물로 나누어 보여주고, 그 시점에 각 나라를 이끌던 정상을 한 줄에 띄워 주는 화면입니다.",
            points: [
              {
                title: "사건 시점과 각국 재임 이력을 교차해 당시 정상 자동 표시",
                desc: "사건을 등록할 때마다 당시 대통령·총리를 일일이 다시 적지 않고, 참여국 ID와 사건 발생 기간을 각국 통치자 재임 테이블과 교차 조회해 그 시점의 정상이 자동으로 뜨게 했습니다.",
              },
              {
                title: "단순 ‘참전국’ 나열 대신 역할과 소속 국가별로 인물 정리",
                desc: "중재에 나선 나라나 피해국까지 교전국처럼 한데 섞이지 않도록 국가별 역할을 나누고, 등장인물도 소속 국가·진영 아래로 묶어 누가 어떤 입장이었는지 바로 읽히게 했습니다.",
              },
            ],
          },
          {
            tabLabel: "상위 흐름 띠 · 개전 원장",
            img: "/shots/papyrus-event-wardecl.webp",
            alt: "동부전선 상위 흐름 띠 및 개전·참전 원장 화면",
            caption: "<strong>상위 흐름 띠와 개전·참전 기록 (클릭 시 확대)</strong> — 큰 전쟁 속 현재 위치(<code>11건 중 5번째</code>)와 기습·선전포고·동맹 참전 경위를 보여줍니다.",
            meta: "parentEventId · WarDeclaration · JPA IN 배치 조회",
            title: "계층형 전쟁 속 시계열 맥락 탐색과 JPA 다중 컬렉션 배치 조회 설계",
            intro: "개별 전투 화면을 보고 있을 때도 상위 전쟁 전체 흐름에서 어느 시점인지 상단 띠로 보여 주어 앞뒤 전투로 바로 이동하고, 국가별 참전 경위를 함께 탐색하는 화면입니다.",
            points: [
              {
                title: "다중 컬렉션 조회 예외와 <code>N+1</code>을 막은 <code>IN</code> 배치 조회 설계",
                desc: "하위 사건·참여국·인물·진영 등 여러 <code>@OneToMany</code> 목록을 한 번에 <code>Fetch Join</code>하면 <code>MultipleBagFetchException</code>과 행 중복이 발생해, 단건 연관은 <code>Fetch Join</code>, 다중 목록은 <code>IN</code> 묶음 조회와 전용 DTO로 분리했습니다.",
              },
              {
                title: "전쟁 내 시계열 흐름 고정과 개전 원장의 국가 전쟁사 양방향 연동",
                desc: "전체 목록이 최신순일 때도 전쟁 내부는 발생 순서(<code>과거 → 최신</code>) 흐름 띠로 맥락을 유지하고, 선전포고·기습·동맹 참전 기록을 테이블로 분리해 각 국가 상세의 전쟁사 탭과 양방향으로 연결했습니다.",
              },
            ],
          },
          {
            tabLabel: "양측 전력 · 손실률",
            img: "/shots/papyrus-evidence.webp",
            alt: "양측 진영 동원 병력 및 손실률 나비형 비교 막대 그래프",
            caption: "<strong>양측 전력·손실률 비교 그래프 (클릭 시 확대)</strong> — 동원 병력과 손실 구성, 우세 배수, 사료별 추정 범위를 함께 비교합니다.",
            meta: "EventSide · 수치 관측(Observation) 모델 · 사료 출처(Source) 연결",
            title: "진영·참여국 다층 귀속과 사료별 추산 범위를 반영한 전력·손실 비교 설계",
            intro: "맞붙은 양측 진영의 동원 병력·장비·손실 규모와 우세 배수를 가운데 축 기준 양방향(나비형) 막대그래프로 대조하고, 사료 근거까지 함께 확인하는 정량 분석 화면입니다.",
            points: [
              {
                title: "단일 숫자 컬럼 대신 진영·참여국·하위 전투를 아우르는 관측 테이블 설계",
                desc: "병력과 피해 규모를 사건 테이블의 단순 컬럼으로 두지 않고 <code>대립 진영(EventSide) · 개별 참여국</code> 단위의 정량 관측 구조로 분리 설계해, 개별 전투는 물론 하위 전투들이 묶인 상위 전쟁에서도 동일 지표끼리 진영별 총전력과 우세 배수를 집계·비교하도록 구현했습니다.",
              },
              {
                title: "사료마다 다른 추산 범위와 출처를 보존하는 양방향 비교 시각화",
                desc: "기록마다 수치가 엇갈리는 역사·분쟁 데이터 특성을 반영해 단일 숫자만 강제하지 않고 사료 출처(<code>Source</code>)와 최소·최대 추정 범위·하한 조건을 함께 저장해, 그래프에서도 확정 수치와 추정 범위를 구분해 읽을 수 있게 설계했습니다.",
              },
            ],
          },
          {
            tabLabel: "3층 인과 관계도",
            img: "/shots/papyrus-mindmap-3d.webp",
            alt: "3층 입체 사건 인과 관계도 화면",
            caption: "<strong>3층 입체 인과 관계도 (클릭 시 확대)</strong> — 바닥(하위 소속) · 공중 곡선(원인→결과) · 상단 위성(공통 인물)으로 선 겹침을 나눴습니다.",
            meta: "Three.js · @xyflow/react · mindmap-3d.lib.ts",
            title: "하위 100여 건 사건의 선 겹침을 세 번 고쳐 그린 3층 인과 관계도",
            intro: "수십~수백 개 세부 사건이 얽힌 큰 사건에서 하위 소속 구조와 앞뒤 원인→결과 흐름, 여러 사건에 걸친 공통 인물을 따라가는 관계도입니다.",
            points: [
              {
                title: "Force 그래프 실패 후 소속 트리 고정과 <code>‘연결만’</code> 모드로 1차 정리",
                desc: "처음에 물리 Force 그래프로 띄웠더니 아직 인과선이 없는 사건들이 섬처럼 흩어졌고, 100여 개 마디를 평면에 다 펼치니 글자가 점처럼 작아졌습니다. 소속 트리를 뼈대로 고정한 뒤 시기 묶음 접기와 인과선이 닿은 사건만 보는 <code>‘연결만’</code> 모드로 먼저 정리했습니다.",
              },
              {
                title: "바닥(소속) · 공중 곡선(인과) · 상단(공통 인물) 3층 높이 분리",
                desc: "평면 한 장에서는 소속 가지와 인과선이 겹치는 한계가 남아서, <code>Three.js</code>로 높이를 3층으로 나누어 선 겹침을 줄이고 두 사건 사이의 연결 경로 찾기를 넣었습니다.",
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
            caption: "<strong>현대 인물 상세 &amp; 인간관계 조정 화면 (클릭 시 확대)</strong> — 친밀·신뢰·권력·격식(<code>-2~+2</code>) 분리 조정과 시기별 변화, 근거 사건 연결을 지원합니다.",
            meta: "HumanRelation · RelationshipPhase · 중첩 인물 등록 모달",
            title: "친밀·신뢰·권력·격식(-2~+2)과 시기별 변화까지 조정하는 인간관계",
            intro: "가족 밖 인물 관계를 단순히 ‘동료·라이벌’ 한 단어로만 적지 않고, 서로 얼마나 가까운지·신뢰하는지·누가 우위에 있는지와 시간에 따른 관계 변화까지 직접 조정하는 기능입니다.",
            points: [
              {
                title: "친밀도·신뢰도·권력·격식을 따로 나누고 단방향 시점 지원",
                desc: "스승–제자 계보와 일반 관계를 구분하고 네 가지 수치를 각각 <code>-2 ~ +2</code>로 조정해 <em>“겉으론 가깝지만 신뢰는 낮은 동맹”</em>이나 한쪽만 견제하는 비대칭 관계도 표현할 수 있게 했습니다.",
              },
              {
                title: "동지에서 정적으로 바뀐 시기 기록과 미등록 인물 바로 추가",
                desc: "관계가 달라진 시점과 계기가 된 사건을 기간별로 남길 수 있고, 아직 DB에 없는 상대 인물은 작성하던 화면을 닫지 않고 그 위 작은 창에서 바로 만들어 연결할 수 있습니다.",
              },
            ],
          },
          {
            tabLabel: "다중 배우자·입양 가계도와 촌수",
            img: "/shots/papyrus-genealogy-multi.webp",
            alt: "다중 배우자 및 입양 가계도 화면",
            caption: "<strong>다중 배우자·입양 가계도와 복합 촌수 (클릭 시 확대)</strong> — 배우자별 자녀 분기선(♥), 입양 점선, ‘손자 · 양손자 · 2촌’이 계산됩니다.",
            meta: "geometry.ts · kinship.ts · 단일 MySQL 세대 단위 IN 조회",
            title: "기성 트리 라이브러리 대신 직접 좌표를 계산한 가계도와 복합 촌수",
            intro: "인물을 누르면 부모·여러 배우자·자녀 세대의 분기선과 입양 점선, 기준 인물 대비 호칭과 촌수(‘아들 · 1촌’, ‘손자 · 양손자 · 2촌’)를 계산해 그려 주는 가계도입니다.",
            points: [
              {
                title: "손자녀 세대 폭부터 합산해 겹치지 않는 다중 혼인 좌표 계산",
                desc: "기성 트리 라이브러리는 <code>부모 1쌍</code>만 가정해 재혼·다중 배우자·입양이 섞이자 선이 한 줄로 겹쳤습니다. 아래 손자녀 세대의 가로 폭부터 재귀로 더한 뒤 배우자별 자녀 자리를 따로 잡았고, 친족 혼인으로 두 번 나오는 조상은 무한 반복을 끊고 마우스를 올리면 양쪽 위치가 함께 표시되게 풀었습니다.",
              },
              {
                title: "혈연·입양 촌수 동시 계산과 별도 그래프 DB 없는 고정 조회",
                desc: "혈연 손자이면서 양자로 입양된 경우 <code>‘손자 · 양손자 · 2촌’</code>처럼 두 관계를 함께 표기하고, 그래프 DB를 따로 두는 대신 세대 단위 <code>WHERE person_id IN (...)</code> 묶음 조회(최대 6회)로 <code>N+1</code> 없이 읽은 뒤 메모리에서 탐색했습니다.",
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
            caption: "<strong>AI 초안 반영 후 서버 검증 배너 (클릭 시 확대)</strong> — DB 데이터와 확실히 일치하는 항목만 잇고 애매한 항목은 상단 배너로 빼 둡니다.",
            meta: "KoreanNameSimilarity · HistoricalTransitionMatcher · @Transactional 분리",
            title: "원문으로 초안은 채우되, 기존 DB 연결은 서버 코드가 다시 검증",
            intro: "기사나 요약글을 넣으면 20여 개 입력 칸의 초안을 채워 주지만, AI가 돌려준 이름을 그대로 믿고 저장하지 않고 서버 코드가 기존 DB와 대조해 확실한 ID만 연결하는 화면입니다.",
            points: [
              {
                title: "<code>김민수/김민주</code> · <code>부자(Jr.)</code> · 시대별 동명 국가 오연결 차단",
                desc: "외래어 표기 흔들림을 잡으려 자모 유사도를 썼더니 <code>김민수 ↔ 김민주</code>가 한 사람으로 묶이거나 <code>트럼프 ↔ 트럼프 Jr.</code>가 합쳐졌습니다. 3글자 이하 자모 유사 제외, <code>Jr./Sr.</code> 및 활동 연도 대조, 사건 연도와 국가 존속 기간 대조를 넣고 애매하면 억지로 잇지 않고 상단 검토 배너로 보류합니다.",
              },
              {
                title: "긴 AI 호출의 트랜잭션 분리와 한도 초과 시 다른 모델 자동 전환",
                desc: "<code>10~25초</code> 걸리는 외부 호출 동안 DB 커넥션을 잡고 있지 않도록 <code>@Transactional</code> 밖에서 호출하게 분리했고, 일일 한도 소진(<code>60분</code>)·분당 혼잡(<code>90초</code>)·응답 잘림(<code>5분</code>) 원인별로 대기 시간을 나눠 다음 가용 모델로 바로 넘어가게 했습니다.",
              },
            ],
          },
          {
            tabLabel: "빈 칸만 채우기 (덮어쓰기 방지)",
            img: "/shots/papyrus-gap-fill.webp",
            alt: "비어 있는 칸만 요청해 채우는 빈 칸 채우기 화면",
            caption: "<strong>비어 있는 칸만 채우기 (클릭 시 확대)</strong> — 이미 적어 둔 제목·개요는 응답 스키마에서 제외해 기존 글을 구조적으로 보호합니다.",
            meta: "AiEventGapFillService · 동적 responseSchema 조립 · 변경 미리보기 & Undo",
            title: "기존 글을 덮어쓰지 못하도록 비어 있는 필드만으로 응답 스키마를 동적 조립",
            intro: "작성 중인 문서에서 빠진 항목만 보완할 때, 사람이 직접 다듬어 둔 제목이나 본문을 LLM이 임의로 고쳐 쓰지 못하도록 스키마 수준에서 차단한 기능입니다.",
            points: [
              {
                title: "프롬프트 지시 대신 비어 있는(<code>null</code>) 칸만으로 요청 스키마 생성",
                desc: "전체 스키마를 열어 두고 프롬프트로만 <em>“기존 값은 유지하라”</em>고 지시하면 다듬어 둔 문장까지 재작성할 위험이 있어, 현재 비어 있는 필드만 추려 매 요청마다 <code>responseSchema</code>를 동적으로 조립해 기존 칸은 반환 자체를 못 하게 설계했습니다.",
              },
              {
                title: "반영 전 1클릭 되돌리기(<code>Undo</code>)와 출력 절단(<code>422</code>) 예외 분리",
                desc: "제안된 값을 DB에 바로 덮어쓰지 않고 화면에서 확인 후 <code>1클릭 되돌리기(Undo)</code>로 복구할 수 있게 했으며, 긴 응답이 토큰 한도로 잘린 경우(<code>422</code>)는 모델 서버 장애(<code>429/503</code>)와 분리해 상위 정확도 모델이 불필요하게 강등되지 않도록 설계했습니다.",
              },
            ],
          },
          {
            tabLabel: "실존 사건(E1~E60) 인과 추천",
            img: "/shots/papyrus-causal-ai.webp",
            alt: "SQL 후보(E1~E60) 제한 원인 사건 추천 화면",
            caption: "<strong>실존 후보 번호(<code>E1~E60</code>) 안에서만 고르는 인과 추천 (클릭 시 확대)</strong> — DB에 실제 있는 사건 번호와 이유만 받아 바로 연결합니다.",
            meta: "AiEventCausalLinksService · SQL 인접 사건 사전 조회",
            title: "없는 사건을 지어내지 못하도록 DB 실존 후보(E1~E60) 안에서만 선택",
            intro: "현재 사건의 앞선 원인과 이후 파생 사건을 추천받을 때, DB에 실제로 등록된 사건으로만 바로 링크가 걸리도록 후보를 제한한 화면입니다.",
            points: [
              {
                title: "자유 생성 대신 SQL로 먼저 추린 후보 번호(<code>E1~E60</code>)만 선택",
                desc: "원인 사건을 자유롭게 적게 했더니 그럴듯하지만 DB에는 없는 사건 제목을 만들어 내서 링크를 걸 수 없었습니다. 호출 전에 SQL로 국가·분야·시기가 맞닿은 실존 사건 최대 60건을 먼저 뽑아 번호와 이유만 고르게 바꿨습니다.",
              },
              {
                title: "추천 이유를 읽어 본 뒤 맞는 사건만 골라 연결",
                desc: "자동으로 바로 저장하지 않고 후보마다 왜 원인과 결과인지 적힌 설명을 화면에서 확인한 뒤 원하는 항목만 체크해 양방향 관계로 반영합니다.",
              },
            ],
          },
          {
            tabLabel: "참전 군부대 분리 편성",
            img: "/shots/papyrus-military-orbat.webp",
            alt: "일반 조직과 분리된 참전 군부대 편성 화면",
            caption: "<strong>참전 군부대 분리 편성 (클릭 시 확대)</strong> — 기업·국제기구와 성격이 다른 함대·사단을 전용 도메인으로 분리해 교전 진영에 배치합니다.",
            meta: "MilitaryUnit · MilitaryUnitMatcher · SideDeployedUnit",
            title: "일반 조직(기업·국제기구)과 분리한 정규 군부대 도메인 및 교전 진영 편성 모델",
            intro: "분쟁·전쟁 기사에서 추출되는 함대·사단·군단을 일반 기업·국제기구 테이블과 섞지 않고, 소속 국가·군종·편제와 양측 교전 진영에 맞춰 구조화하는 도메인입니다.",
            points: [
              {
                title: "군종·상하위 편제·투입 진영을 담는 전용 테이블과 추출 스키마 분리",
                desc: "정규 군부대는 일반 기업·기구와 달리 군종(육·해·공), 상하위 부대 편제, 교전 진영 배치(<code>SideDeployedUnit</code>) 속성을 가집니다. 이를 일반 조직 도메인에서 분리하고 AI 추출 스키마도 별도 채널로 나누어 진영 편성표로 바로 이어지게 설계했습니다.",
              },
              {
                title: "국가별 동명 부대(<code>제1사단</code>) 충돌을 막는 소속국 접두어 정규화",
                desc: "미국·독일·한국 등 여러 나라에 공통으로 존재하는 <code>제1사단 · 제7함대</code> 같은 부대명이 타국 부대와 혼동되지 않도록 소속 국가 매핑과 국가명 접두어 정규화 규칙을 두어 정확한 진영으로 연결했습니다.",
              },
            ],
          },
          {
            tabLabel: "AI 개발 통제 · 보안 설계",
            img: "/shots/papyrus-dev-worklog.webp",
            alt: "개발 설계 이력 및 AI 통제·보안 구조 화면",
            caption: "<strong>설계 이력 관리(<code>/dev-worklog</code> · 클릭 시 확대)</strong> — 기능 추가 전 설계 검토 문서와 영향 범위를 기록하고 보안·테스트 기준을 검증합니다.",
            meta: "docs/*-review.md · Flyway · JUnit 5 · Fail-Closed 인가 · 민감정보 마스킹",
            title: "설계 선행·회귀 테스트 기반의 AI 통제 원칙과 외부 연동 보안 아키텍처",
            intro: "AI 보조 도구가 기존 도메인 로직이나 UI 일관성을 해치지 못하도록 작업 파이프라인을 강제하고, 외부 LLM 연동 및 공개 운영에 맞춘 보안 계층을 적용한 구조입니다.",
            points: [
              {
                title: "사전 설계 문서 → 불변 Flyway → 공용 UI 규격 → <code>tsc · JUnit 5</code> 검증",
                desc: "구현 전 기존 테이블 재사용 여부와 대안을 검토 문서(<code>docs/*-review.md</code>)로 먼저 확정한 뒤 기존 <code>Flyway</code> 이력 수정 금지, 공용 모달·디자인 토큰 사용, 작은 단위 정적 분석과 <code>JUnit 5</code> 회귀 테스트 통과 후 반영하는 규칙을 고정했습니다.",
              },
              {
                title: "기본 차단(<code>Fail-Closed</code>) 인가, 전송 전 민감정보 마스킹, 조회·편집 API 분리",
                desc: "소유권·권한 검증에 기본 차단 원칙과 단기 액세스 토큰(<code>15분</code> · DB 리프레시 회수)을 적용하고, 외부 AI 호출 전 연락처·비공개 정보 마스킹 필터와 일반 열람 화면에서 쓰기·AI 호출 API 경로를 격리하는 보안 구조를 적용했습니다.",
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
      "변경 이력 없이 DB 프로시저에 묶여 있던 PHP + React 단일 웹을 운영 중단 없이 NestJS · 통합 SDK · Nx · K8s로 옮긴 기록입니다.",
    links: [
      { label: "보듬케어 8p 포트폴리오 PDF", href: "/docs/taeyoung-bodumcare-portfolio.pdf" },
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
            meta: "create-if-not-exists-routines.ts (2.8만 줄) · mysqldump Diff · Prisma · Kysely",
            title: "이력 없던 580여 개 DB 프로시저를 코드로 관리한 뒤 서버로 전환",
            intro: "합류 당시 PHP 서버는 5자리 코드로 DB 안의 프로시저·함수 580여 개를 실행하는 구조라, 무슨 로직이 있는지와 변경 이력을 아무도 알 수 없었습니다.",
            points: [
              {
                title: "1차 해결 — 전 프로시저를 단일 코드 파일(<code>2.8만 줄</code>)과 명세표로 추출",
                desc: "DB 툴로 바로 덮어써 장애가 나도 되돌릴 수 없던 프로시저들을 Git 단일 파일과 반영 스크립트로 끌어내 리뷰·롤백·실서버 Diff를 만들고, <code>화면 ↔ 호출코드 ↔ 프로시저명</code> 명세표로 수정 전 영향 범위부터 확인했습니다.",
              },
              {
                title: "2차 근본 전환 — <code>/api/v2</code>로 <code>NestJS · Prisma · Kysely</code> 단계 이관",
                desc: "단일 파일 동시 수정 충돌과 SQL 문자열 오타 한계를 풀기 위해 <code>/api/v2</code>로 <code>NestJS</code>를 붙여, 일반 스키마·CRUD는 <code>Prisma</code>로, 복잡한 다중 조인·집계는 <code>.prisma</code> 타입을 받아 쓰는 <code>Kysely</code> 코드와 테스트로 옮겼습니다.",
              },
            ],
          },
          {
            tabLabel: "무중단 전환 후 전체 아키텍처",
            svg: BODUMCARE_ARCH_SVG,
            caption: "<strong>전환 후 멀티 앱 · 사내 Verdaccio · 물리 DB 3종 분리 · K8s 무중단 아키텍처</strong>",
            meta: "/api/v2 경로 분기 · NestJS (api · biz-api) · MariaDB 3개 물리 DB 분리",
            title: "매일 센터가 쓰는 서비스를 멈추지 않고 옮긴 경로 분기와 DB 분리 구조",
            intro: "전국 요양기관이 매일 출결·돌봄 기록과 청구를 처리하는 서비스라 개발을 멈추고 처음부터 다시 짜는 방식은 선택할 수 없었습니다.",
            points: [
              {
                title: "기존 PHP와 <code>/api/v2</code> <code>NestJS</code> 공존으로 운영 중단 없는 이관",
                desc: "앞단 라우팅에서 <code>/api/v2/*</code> 요청만 새 <code>NestJS</code> 서버로 보내도록 길을 터 두고, 모바일 확장이 급하거나 수정이 잦은 송영·공단 청구·회계 도메인부터 순차적으로 옮겨 기존 센터 업무가 끊기지 않게 했습니다.",
              },
              {
                title: "성격이 다른 데이터를 3개 물리 MariaDB로 분리",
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
            title: "앱마다 통신 코드를 따로 짜던 중복을 없앤 SDK와, Nx로 묶은 이유",
            intro: "웹(Webpack·Next·Vite)과 모바일(React Native) 앱이 늘어나면서 앱마다 axios/fetch 호출과 URL·응답 타입을 각자 짜다 보니 스펙이 조금만 바뀌어도 런타임 오류가 반복됐습니다.",
            points: [
              {
                title: "백엔드 API만 만들면 프론트는 SDK 함수만 부르면 끝나는 구조",
                desc: "<code>NestJS</code> 컨트롤러를 작성하면 타입뿐 아니라 실제 호출 함수까지 자동 생성되는 <code>@bodumcare/api-sdk</code>를 도입해, 프론트 개발자는 별도 통신 기술을 신경 쓸 필요 없이 SDK 함수 호출만으로 개발하게 통일했습니다.",
              },
              {
                title: "이 SDK 효과를 살리기 위해 <code>Nx 20</code> 모노레포로 통합",
                desc: "서버와 10개 웹·앱을 <code>Nx</code> 의존성 그래프로 묶자 <strong>백엔드 수정 → SDK 자동 재생성 → 이를 쓰는 모든 앱의 타입 깨짐 여부 확인</strong>이 배포 전에 한 번에 돌았고, 변경 영향이 있는 앱만 골라 빌드할 수 있게 됐습니다.",
              },
            ],
          },
          {
            tabLabel: "윈도우 원클릭 로컬 세팅 GUI",
            svg: BODUMCARE_GUI_SVG,
            caption: "<strong>직접 만든 윈도우용 로컬·DB 관리 프로그램</strong> — hosts 도메인, 3개 DB·프로시저 자동 시딩, 멀티 서버 기동과 포트 감시를 버튼으로 처리합니다.",
            meta: "Docker Compose 3-DB 자동 시딩 · Windows hosts · PID + TCP 포트 이중 감지",
            title: "프로시저와 3개 DB 때문에 이틀 걸리던 로컬 개발 세팅을 버튼 하나로 단축",
            intro: "신규 인원이나 다른 작업자가 로컬 PC에 개발 환경을 꾸릴 때 잔여 프로시저와 여러 DB·서버 세팅이 너무 복잡해 이틀씩 걸리던 병목을 푼 도구입니다.",
            points: [
              {
                title: "<code>Prisma</code>가 못 만드는 프로시저 권한 충돌과 3개 DB 자동 시딩",
                desc: "아직 남아 있던 프로시저들에 실서버 전용 계정명이 박혀 있어 로컬 DB에 그냥 넣으면 권한 오류가 났습니다. Docker 기동 시 3개 물리 DB 스키마와 로컬 계정 권한, 프로시저 본문을 순서대로 자동 주입하도록 시딩 스크립트를 표준화했습니다.",
              },
              {
                title: "도메인 등록·전체 서버 기동·SDK 재생성을 묶은 윈도우 GUI 제작",
                desc: "Windows <code>hosts</code> 도메인 10여 개 등록과 터미널 7개 명령어를 일일이 치지 않도록 원클릭 관리 GUI를 만들어 신규 인원도 첫날 바로 개발에 들어갈 수 있게 줄였습니다.",
              },
            ],
          },
          {
            tabLabel: "외주 코드 보호용 사내 Verdaccio",
            img: "/shots/bodum-monorepo-tree.webp",
            alt: "Nx 단일 모노레포 apps 및 packages/verdaccio 디렉터리 구조",
            caption: "<strong>Nx 모노레포 및 <code>packages/verdaccio/</code> 분리 구조 (클릭 시 확대)</strong> — 핵심 소스는 닫아 두고 외주 협업에 필요한 패키지만 골라 발행합니다.",
            meta: "사내 Verdaccio 레지스트리 · 스코프별 ACL (readonly) · 공용 ESLint · API 요청서",
            title: "모노레포 원본은 비공개로 지키면서 외주사에도 똑같은 SDK를 배포",
            intro: "외주 개발사와 모바일·화면 작업을 함께할 때 핵심 정산 로직과 3개 DB 스키마가 들어 있는 모노레포 전체 소스를 열어 줄 수 없어 구축한 패키지 분리 구조입니다.",
            points: [
              {
                title: "사내 <code>Verdaccio</code>에 SDK·공통 UI·린트만 읽기 전용(<code>readonly</code>) 배포",
                desc: "사내 프라이빗 패키지 저장소를 띄워 코어팀만 발행(<code>publish</code>) 권한을 갖고 외주사에는 읽기 전용 토큰만 발급했습니다. 덕분에 외주 개발자도 백엔드 원본을 보지 않고 사내와 똑같이 <code>@bodumcare/api-sdk</code> 함수로 안전하게 개발했습니다.",
              },
              {
                title: "구두 전달 대신 API 요청 양식과 공용 린트로 협업 기준 통일",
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
            meta: "Passport 멀티 JWT · PartnerMenuAuthGuard (Reflector) · 재활 전용 물리 DB 연동",
            title: "웹 도메인에 묶여 있던 파일 세션을 걷어내고 모바일·스마트 재활 기기로 확장",
            intro: "기존 PHP 파일 세션은 센터 PC 웹 도메인 하나에서만 동작해 모바일 앱과 외부 기기 확장이 막혀 있었습니다. 서비스별 독립 로그인과 외부 기기 DB 연동을 새로 짰습니다.",
            points: [
              {
                title: "4개 서비스별 독립 JWT와 계정별 메뉴 접근 권한 가드",
                desc: "보호자 앱·스마트 재활 테이블·세무 파트너 웹·백오피스별로 JWT 전략과 토큰 갱신을 분리하고, 파트너 웹은 컨트롤러에 붙인 <code>@MenuId</code>를 서버 가드(<code>Reflector</code>)에서 검사해 권한 없는 메뉴 API 호출을 차단했습니다.",
              },
              {
                title: "별도 물리 DB에 쌓이는 스마트 측정 키오스크·재활 기록 통합",
                desc: "외부 혈압·체온 키오스크와 스마트 인지 테이블, 보행 근력 평가(<code>TUG</code>) 전용 물리 DB를 센터 메인 DB 어르신 계정과 매핑해, 기기에서 잰 데이터가 간호 일지와 보호자 앱 건강 리포트에 바로 이어지게 연결했습니다.",
              },
            ],
          },
          {
            tabLabel: "건보공단 엑셀 4종 양방향 연동",
            img: "/shots/bodum-nhis-sync.webp",
            alt: "국민건강보험공단 업무포털 계약자 엑셀 연동 안내 화면",
            caption: "<strong>건보공단(롱텀) 4종 엑셀 양방향 연동 (클릭 시 확대)</strong> — 오픈 API가 없는 공단 포털의 구·신양식 엑셀을 자동 판별해 동기화합니다.",
            meta: "건보공단 4대 서식 파서·생성기 · 단건 승하차 PATCH · 이중 자필 전자동의서",
            title: "오픈 API 없는 건보공단 서식 이중 입력 해소와 현장 동시 입력 충돌 해결",
            intro: "건보공단 포털(롱텀)은 외부 연동 API를 제공하지 않아 사회복지사가 공단과 ERP 양쪽에 똑같은 일정과 수급자 정보를 두 번 입력하던 문제를 푼 기능입니다.",
            points: [
              {
                title: "공단 구·신양식 헤더 자동 판별과 4종 서식 양방향 연동",
                desc: "공단 포털의 계약자·청구상세·급여계획·근무일정표 엑셀 양식이 개편될 때도 헤더 구성을 보고 구/신양식을 자동 구분해 읽고, 센터 일정도 공단 업로드용 파일로 바로 내보내게 구현했습니다.",
              },
              {
                title: "동시 클릭 시 덮어쓰이던 차량 승하차 API 분리와 전자동의서",
                desc: "여러 차량 동승자가 동시에 승하차를 누를 때 전체 배열이 덮어써지던 문제를 단건 <code>PATCH</code> API로 쪼개 보호자 알림과 이었고, 종이로 받던 개인정보 동의서는 직원 앱에서 수급자·보호자 이중 서명을 받아 보관하게 바꿨습니다.",
              },
            ],
          },
          {
            tabLabel: "실제 센터 데이터 청구 금액 검증",
            img: "/shots/bodum-suga-notice.webp",
            alt: "장기요양보험 등급·시간별 급여수가 및 월 한도액 초과 본인부담 기준 화면",
            caption: "<strong>장기요양 고시 수가·한도초과 및 청구 검증 (클릭 시 확대)</strong> — 실제 운영 센터의 다양한 수급자 케이스를 자동 테스트로 묶어 매 배포마다 대조합니다.",
            meta: "고시 수가·감경·월 한도초과 분리 청구 · 실센터 정답 대조 테스트 (bills.spec.ts)",
            title: "장기요양 수가·감경·한도초과 정산 설계와 실센터 데이터 전수 검증 체계",
            intro: "장기요양 본인부담금은 등급·시간별 고시 수가에 감경 비율, 기초수급 여부, 월 한도액 초과분 100% 부담까지 얽혀 있어, 10원만 틀려도 센터 수납 사고로 이어집니다.",
            points: [
              {
                title: "실운영 센터 수십 건을 정답 테스트셋(<code>bills.spec.ts</code>)으로 구축",
                desc: "등급·감경·기초수급·등급외·한도 초과가 섞인 실제 센터 케이스들을 통합 테스트로 만들고 기존 청구 결과와 전수 비교해, 서식이나 규칙을 고칠 때마다 CI에서 금액 정합성을 자동 검증했습니다.",
              },
              {
                title: "공단 신양식의 기관 보전금 분리 규칙을 출시 전 자동 검증으로 사전 차단",
                desc: "전수 대조 테스트를 통해 신양식 공단 엑셀에 새로 도입된 기관 지원금 항목(<code>이동서비스비·방역지원금</code>)이 수급자 본인부담금과 분리 계산되어야 하는 케이스를 출시 전에 잡아내 정산 정확도를 지켰습니다.",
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
            title: "매주 목요일 90분 서비스 점검과 수동 업로드를 없앤 K8s 무중단 배포",
            intro: "합류 초기에는 매주 목요일 90분간 점검을 걸고 변경 파일을 눈으로 비교해 FTP로 올린 뒤 실서버를 멈추고 빌드하느라 배포에 하루가 걸렸습니다.",
            points: [
              {
                title: "임시 빌드 파드 · 선행 DB 마이그레이션 · 토큰 노출 차단",
                desc: "임시 K8s 파드에서 <code>Nx affected</code>와 청구 테스트를 통과한 앱만 빌드하고 <code>Verdaccio</code> 토큰은 BuildKit <code>--secret</code>으로만 주입했습니다. DB 스키마 변경은 단독 Job으로 먼저 실행하고 실패 시 자동 롤백되게 묶었습니다.",
              },
              {
                title: "파드 교체 중 <code>502</code> 끊김과 다중 파드 배치 중복 실행 해결",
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
            title: "운영을 멈추지 않고 7개월간 매 배포마다 기록하며 줄인 1,700건의 누적 오류",
            intro: "오래된 JS 기반 React 코드에 TypeScript와 엄격한 린트 규칙을 적용하자 약 1,700건의 오류가 한꺼번에 드러났고, 이를 현실적으로 갚아 나간 기록입니다.",
            points: [
              {
                title: "한꺼번에 멈추고 고치는 대신 매 배포마다 추이를 기록하며 감축",
                desc: "신규 기능 일정이 계속 도는 상황에서 올스톱 리팩터링은 불가능해, 배포할 때마다 남은 타입·린트 오류 수를 문서에 기록하며 건드리는 도메인부터 꾸준히 줄여 7개월 만에 타입 에러 약 1,000건과 린트 에러 700여 건을 정리했습니다.",
              },
              {
                title: "모호한 이름과 원본 데이터 변이를 막는 팀 린트 규칙 정착",
                desc: "<code>info·data</code> 같은 모호한 변수명이나 배열·객체 원본을 직접 바꾸는 코드를 공용 린트 규칙으로 막아 이후 새 코드에서 같은 문제가 다시 쌓이지 않게 했습니다.",
              },
            ],
          },
          {
            tabLabel: "웹 빌드 병목 측정과 번들 분할",
            img: "/shots/bodum-bundle-after.webp",
            alt: "지연 로딩 분할 후 번들 트리맵",
            caption: "<strong>지연 로딩 분리 후 번들 트리맵 (클릭 시 확대)</strong> — 로더별 소요 시간을 측정해 외부 패키지 재변환을 막고 무거운 엑셀 모듈을 분리했습니다.",
            meta: "SpeedMeasurePlugin · babel-loader 범위 조정 · xlsx/jszip & 라우트 지연 로딩",
            title: "짐작 대신 로더별 시간 측정으로 잡아낸 100초 웹 빌드 병목과 번들 분할",
            intro: "기존 센터 웹(Webpack) 빌드가 100초 가까이 걸리고 초기 파일 하나가 지나치게 커서, 어디서 시간이 새는지 먼저 측정한 뒤 손본 작업입니다.",
            points: [
              {
                title: "<code>SpeedMeasurePlugin</code>으로 찾은 외부 패키지 재변환(70초) 제거",
                desc: "로더별 시간을 찍어 보니 <code>babel-loader</code>가 이미 빌드된 외부 <code>node_modules</code>까지 다시 변환하느라 약 70초를 쓰고 있었습니다. 변환 대상을 정리하고 <code>@mui</code> 트리셰이킹을 맞춰 빌드 지연을 걷어냈습니다.",
              },
              {
                title: "공단 엑셀 처리용 무거운 라이브러리와 화면별 지연 로딩",
                desc: "모든 화면 첫 진입에 함께 딸려 오던 대용량 엑셀·압축 모듈(<code>xlsx · jszip</code>)과 하위 메뉴 라우트를 실제로 쓰는 시점에 불러오도록 쪼개 초기 로딩 부담을 줄였습니다.",
              },
            ],
          },
          {
            tabLabel: "법정 서식 PDF 개선 · 개인정보 보호",
            img: "/shots/bodum-vector-pdf.webp",
            alt: "법정 서식 벡터 PDF 출력물",
            caption: "<strong>벡터 PDF로 옮긴 법정 서식 출력물 (클릭 시 확대)</strong> — 직인·표 경계가 밀리지 않고 좀비 프로세스 없이 일괄 출력됩니다.",
            meta: "Next.js @react-pdf/renderer · AES-256-GCM · iron-session BFF · ULID + 429 잠금",
            title: "장애가 잦던 구형 PDF 출력기 단계 전환과 어르신·종사자 민감정보 보호",
            intro: "구형 PHP에서 40여 종 문서를 가상 화면(wkhtmltopdf)으로 찍어내며 생기던 좀비 프로세스와 직인 밀림을 고치고, 의료·급여 개인정보 보호를 강화한 작업입니다.",
            points: [
              {
                title: "40여 종 중 법적 규격이 민감한 핵심 서식 20종부터 벡터 PDF로 전환",
                desc: "무리하게 전체를 한 번에 바꾸지 않고 출력 빈도가 높고 양식 오차에 민감한 법정 별지·급여명세서·인건비 비율 증명서 20종부터 <code>@react-pdf/renderer</code> 벡터 PDF와 청크 분할 출력으로 옮겨 좀비 프로세스와 표 밀림을 없앴습니다.",
              },
              {
                title: "주민번호 암호화·기본 마스킹과 비로그인 알림톡 명세서 보호",
                desc: "주민번호는 <code>AES-256-GCM</code> 암호화와 조회 기본 마스킹을 걸고, 어드민 토큰은 <code>iron-session</code> 서버 쿠키에 격리했으며 알림톡 급여명세서 링크는 <code>ULID</code>와 생년월일 5회 오류 잠금(<code>HTTP 429</code>)을 적용했습니다.",
              },
            ],
          },
        ],
      },
    ],
  },

  "bodumcare-biz": {
    kicker: "실무 프로젝트 · ㈜엠게임 단독 풀스택 구축 (2025.02 ~ 2025.11)",
    title: "보듬케어 비즈 — 사회복지 회계·세무 플랫폼 및 W4C 정부 인증",
    summary:
      "회계·원천세·4대보험 서버와 세무대행 웹, Java·Tomcat 공동인증서 서버, 보건복지부 W4C 27개 공식 인증을 단독 구축한 요약입니다.",
    links: [
      { label: "보듬케어 8p 포트폴리오 PDF", href: "/docs/taeyoung-bodumcare-portfolio.pdf" },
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
            meta: "NestJS (biz-api) · Prisma · React 19 (partner, FSD) · @biz/api-sdk",
            title: "요양기관과 세무대행사가 함께 쓰는 회계·세무·4대보험 플랫폼 단독 구축",
            intro: "요양기관 원장님과 여러 기관을 맡아 기장하는 세무·노무 대행 파트너가 예결산·통장 전표·원천세·연말정산·4대보험·정부 보고까지 처리하는 플랫폼입니다.",
            points: [
              {
                title: "외주 초기 프로토타입 이후 백엔드와 세무대행 웹 전 과정 직접 구축",
                desc: "초기 프로토타입 이후 사내 개발을 전담해 예결산·결의서·원천세·연말정산·4대보험(취득·상실·보수총액) 서버(<code>biz-api</code>)와 다수 기관을 일괄 기장하는 파트너 웹(<code>partner</code>)을 직접 구축했습니다.",
              },
              {
                title: "<code>@biz/api-sdk</code>로 회계·세무 화면과 서버 타입 일치",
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
            title: "개발 전 인허가 요건을 먼저 확인해 오픈뱅킹 대신 바로빌 중계로 일정 확보",
            intro: "기관 통장 입출금과 세금계산서·현금영수증을 자동으로 끌어와 사회복지 재무회계 규칙에 맞는 계정과목(관·항·목·세목) 전표로 이어 주는 기능입니다.",
            points: [
              {
                title: "명세서와 인허가 절차 사전 확인으로 수개월의 일정 지연 방지",
                desc: "처음 기획은 금융결제원 오픈뱅킹 직연동이었으나, 구현 전 연동 명세와 전자금융 인허가·보안심사 요건을 끝까지 확인해 수개월이 걸리는 리스크를 공유하고 즉시 상용 연동이 가능한 바로빌 SOAP 3종 중계로 방향을 바꿔 출시 일정을 지켰습니다.",
              },
              {
                title: "사회복지 전용 <code>관·항·목·세목</code> 예산·결의 체계 반영",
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
            title: "세무 대행 초기 1년 치 소급 수집과 재조회 시 중복 전표 방지",
            intro: "신규 가입한 요양기관의 연초부터 밀린 1년 치 통장·증빙 내역을 한 번에 끌어와 결의서·현금출납장·총계정원장으로 맞추는 회계장부 화면입니다.",
            points: [
              {
                title: "외부 API 조회 기간 제한을 고려한 자동 구간 분할 수집",
                desc: "세무 대행사가 과거 1년 치 내역을 한꺼번에 불러올 때 외부 API의 1회 조회 일수 제한에 걸려 끊기지 않도록 서버에서 기간을 자동으로 잘라 순차 수집하게 처리했습니다.",
              },
              {
                title: "같은 기간을 다시 불러와도 전표가 두 번 생기지 않도록 고유키 관리",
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
            caption: "<strong>공동인증 보안툴킷 서버 모듈 설치·검수 확인서 (클릭 시 확대)</strong> — <code>JUSToolkit.jar</code> · <code>libUSToolkit.so</code> 기반 전자서명 검증 및 인증서 관리 서버입니다.",
            meta: "Java 21 · Maven · Tomcat 11 (cert-manager.war) · JUSToolkit + JNI (.so) · AES 암호화",
            title: "Node.js에서 돌릴 수 없는 인증기관 모듈을 위해 따로 구축한 Java · Tomcat 서버",
            intro: "세무 대행과 정부 시스템 연계를 위해 각 요양기관의 공동인증서(.pfx)를 웹에서 전자서명 검증 후 안전하게 수집·보관해야 해서 구축한 전용 인증 서버입니다.",
            points: [
              {
                title: "Java · C 라이브러리(<code>JNI</code>) 전용 보안툴킷을 <code>Tomcat 11</code> 컨테이너로 분리",
                desc: "인증기관 서버 보안툴킷(<code>JUSToolkit.jar</code> + 리눅스 C 라이브러리 <code>libUSToolkit.so</code>)이 Java 전용이라 <code>NestJS(Node.js)</code> 안에서는 실행할 수 없었습니다. 그래서 <code>Java 21 + Maven + Tomcat 11</code> 서블릿 서버(<code>cert-manager.war</code>)를 별도 Docker 컨테이너로 직접 개발해 전자서명 검증(<code>CMS_VerifySignedData</code>)과 기관별 <code>.pfx</code> 보관을 처리했습니다.",
              },
              {
                title: "인증서 비밀번호 <code>AES</code> 암호화 보관과 조회 응답 평문 차단",
                desc: "<code>biz-api</code>에서는 인증서 비밀번호와 만료일만 받아 랜덤 IV 기반 <code>AES</code>로 암호화해 저장하고, 일반 화면 조회 API에서는 비밀번호 평문이 절대 내려가지 않도록 권한과 경로를 분리했습니다.",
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
            meta: "W4cService (27개 SOAP 연계) · 원시 Fault XML 복원 · ARIA-256 공백(0x20) 패딩",
            title: "삼켜지던 에러 XML 복원과 ARIA-256 패딩 직접 구현으로 통과한 27개 정부 인증",
            intro: "요양기관이 회계·인사 데이터를 보건복지부 사회서비스정보시스템(W4C)에 따로 수기 업로드하지 않고 클릭만으로 바로 전송할 수 있게 만든 27개 정부 표준연계 모듈입니다.",
            points: [
              {
                title: "라이브러리가 버리던 원시 <code>Fault XML</code> 복원과 가이드 누락 항목 확인",
                desc: "연계 테스트 중 정부 서버가 오류를 반환할 때 <code>nestjs-soap</code>이 원문 XML을 삼켜 버려 왜 거부됐는지 알 수 없었습니다. 원시 <code>Fault XML</code> 복원 파서를 직접 짜서 거부 사유를 확인하고, 공식 가이드 문서에 빠져 있던 필수 항목은 사회보장정보원 담당자와 요청 패킷을 대조해 확정했습니다.",
              },
              {
                title: "정부 수신 서버 규격에 맞춘 <code>ARIA-256</code> 공백(<code>0x20</code>) 패딩 구현",
                desc: "일반적인 <code>PKCS#7</code> 패딩으로 암호화해 보냈더니 수신 측 복호화 오류가 나서, 정부 규격에 맞는 16바이트 공백(<code>0x20</code>) 패딩 암·복호화기와 사전 검증 API(<code>/w4c/verify</code>)를 직접 구현해 27개 전 항목 공식 적합 공문을 받았습니다.",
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
            caption: "<strong>동아대학교 취업지원실 학생 포털 (클릭 시 확대)</strong> — 스터디룸 예약, 상담·비교과 대기접수, 취업 제휴 서비스와 워크넷 채용 연동을 통합했습니다.",
            meta: "Laravel 8 · 고객사 PM 겸임 · 스터디룸/비교과 예약 · 워크넷 OpenAPI",
            title: "공간·비교과 예약 설계와 워크넷 OpenAPI 명세 대조를 통한 범위 역제안 (PM 겸임)",
            intro: "학생들이 스터디룸을 빌리고 진로·취업 상담과 비교과 프로그램에 신청하며 학과별 채용 공고를 확인하는 대학 취업지원 통합 포털입니다.",
            points: [
              {
                title: "동반 학번 중복을 막은 스터디룸 예약과 정원 마감 시 자동 대기접수",
                desc: "스터디룸 예약 시 동반 이용 학생들의 학번까지 함께 매핑해 같은 시간대 중복 예약을 막고 주 2회 한도·노쇼 2회 시 자동 이용 제한을 걸었습니다. 비교과 프로그램은 정원이 차면 자동으로 대기접수로 넘어가는 5단계 모집 상태와 일정 달력을 구현했습니다.",
              },
              {
                title: "공개 워크넷 API 응답 항목을 끝까지 대조해 개발 범위를 역제안",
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
            title: "교내 SEED 암호화 SSO · 학사 Oracle 연동과 대학 보안 자율점검 통과",
            intro: "학사 DB의 재학·학과 정보와 연동해 관심 직무별 채용·프로그램 알림을 보내고, 대학 정보보안 기준에 맞춰 관리자 접근을 통제한 백오피스입니다.",
            points: [
              {
                title: "교내 포털 <code>KISA SEED</code> SSO 복호화 및 19개 직무 ‘학생 알리미’",
                desc: "학교 포털에서 넘어오는 <code>SEED</code> 암호화 토큰을 복호화해 학사 Oracle DB와 학생 정보를 연결하고, 학생이 고른 19개 관심 직무에 맞춰 공고와 비교과 소식을 묶어 보내는 알림 기능을 구축했습니다.",
              },
              {
                title: "중복 로그인 차단·10분 자동 로그아웃·IP 제한으로 대학 보안 점검 통과",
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
            title: "다단계 판매 조직의 4단계 직급 승격 판정과 상위 추천 라인별 수수료 분배",
            intro: "가전 렌탈·일시불 상품을 판매하는 다단계 영업 조직에 맞춰, 누가 누구를 모집했고 상위 라인에 어떤 직급자가 있는지에 따라 건별 수수료가 나뉘어 떨어지는 판매·정산 사이트입니다.",
            points: [
              {
                title: "4단계 직급(<code>VIP → MVG → LENITH → AVENUEL</code>) 승격과 라인별 수당 분배",
                desc: "개인 누적 판매, 직접 모집한 하위 직급자 수, <code>월 팀 100건 이상 5개월 연속 유지</code> 조건을 함께 따져 승격과 미달 사유를 계산하고, 주문마다 판매원 직접 수당(<code>58~97%</code>), 모집 보너스(<code>10%</code>), 중간 직급 차액, 최상위 팀 <code>5%</code> 성과금이 계보에 따라 나뉘어 정산되게 구현했습니다.",
              },
              {
                title: "하위 추천 계보 트리 기반 열람 권한 격리와 요율 변경 이력 분리 설계",
                desc: "같은 지사·그룹 코드 소속이라도 타 라인 실적은 조회할 수 없도록 본인 하위 추천 계보 트리 범위로만 매출·수당 열람 권한을 격리하고, 수수료율이 바뀔 때 과거 정산금이 흔들리지 않도록 적용 시점별 요율 이력 분리와 주민번호 비식별화를 설계했습니다.",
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
            title: "바우처 결제 원장으로 근로기준법 제수당과 기관 수지를 시뮬레이션한 ‘일가다’",
            intro: "장애인 활동지원 등 바우처 기관은 결제된 바우처 시간으로 수입이 들어오지만 활동지원사에게는 근로기준법상 주휴·야간·연차 수당을 챙겨 줘야 해서, 그 차액과 기관 수지를 자동 계산해 주는 노무 정산 시스템입니다.",
            points: [
              {
                title: "구·신규 단말기 원장 호환과 국비·지방비 같은 날 중복 일수 처리",
                desc: "단말기 개편 전후 엑셀 원장을 모두 읽게 만들고, 하루에 국비와 시도·시군구비 바우처를 함께 썼을 때 전체 근무일수 중복은 빼면서도 지방비 근무일수가 <code>0일</code>로 사라지지 않도록 노무 자문사와 우선순위 규칙 및 과오반납 차감을 확정해 반영했습니다.",
              },
              {
                title: "자정 경계 야간(<code>22~06시</code>)·휴일 근무 시간 절단과 공휴일 4가지 분기",
                desc: "<code>휴일 밤 21시~익일 04시</code>처럼 날짜를 넘기는 근무를 시간대별로 잘라 가산 시간을 구하고, 유급휴일 계획표 대조(<code>계획 유/무 × 실제 근무 유/무</code> 4가지), 주휴·연차를 반영해 바우처 지급액 대비 법정수당 차액을 계산했습니다.",
              },
            ],
          },
          {
            tabLabel: "세무 기장 ERP · 고객사 PM 수행",
            img: "/shots/baraem-aramaru.webp",
            alt: "아쿠아리움 아라마루 실제 운영 사이트 화면",
            caption: "<strong>아쿠아리움 아라마루 (<code>aramaruaquarium.com</code> · 클릭 시 확대)</strong> — 고객사 PM과 개발을 맡아 현재까지 운영 중인 사이트입니다.",
            meta: "총 12건 구축 · 주요 5건 고객사 PM 겸임 · 파인케어(세무 ERP) · 동아대 발전기금",
            title: "노무·세무 정산부터 대학·기관 사이트까지 12건 구축 및 5건 고객사 PM 수행",
            intro: "1년 4개월간 세무 서식 기장 ERP(파인케어), 바우처 노무 정산(일가다), 다단계 정산(렌쿠), 대학 포털·발전기금 등 12개 프로젝트를 구축하며 요구사항 정리부터 배포까지 맡았습니다.",
            points: [
              {
                title: "조건 하나가 바뀔 때 연쇄로 바뀌는 정산 항목을 표로 먼저 확정",
                desc: "급여·수수료 시스템은 시급이나 기준 시간 하나만 바뀌어도 주휴·연차·4대보험·사업주 수익까지 연쇄로 바뀝니다. 코딩 전에 자문 노무사·고객사와 반올림 단위와 예외 케이스를 문서로 먼저 못 박아 재작업을 줄였습니다.",
              },
              {
                title: "이후 장기요양 청구·회계 SaaS(보듬케어 · 비즈) 설계의 밑바탕",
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
            title: "게임 아이템 거래소·지갑(누미네), LLM 웹소설·채팅(쿠스), 커머스(핑고) 서버 개발",
            intro: "보듬케어와 병행해 수행한 사내 신규 플랫폼 2건과 이후 커머스 스타트업 백엔드 총괄 내역입니다.",
            points: [
              {
                title: "누미네 마켓플레이스·지갑 &amp; 쿠스(LLM 웹소설·채팅) 백엔드",
                desc: "게임별 아이템 매물 등록·시세 조회·거래 체결 API와 모바일 지갑 입출금 동기화 서버(<code>누미네</code>), 세계관·캐릭터 설정 기반 외부 LLM 연동 소설 이어쓰기·채팅 서버(<code>쿠스</code>)를 <code>NestJS · Prisma</code>로 개발했습니다.",
              },
              {
                title: "핑고 쇼핑 커머스 백엔드 총괄 (개발팀 팀장 · 2026.05 ~ 2026.07)",
                desc: "쇼핑 커머스 플랫폼의 회원·상품 카탈로그·주문 처리 백엔드 API 설계와 개발을 맡아 구축했습니다(경영상 사유로 회사 폐업).",
              },
            ],
          },
        ],
      },
    ],
  },

  "busan-ibc": {
    kicker: "실무 프로젝트 · 부산인터넷방송국 개발팀 주임 (2019.12 ~ 2021.03 · 총 23건)",
    title: "부산인터넷방송국 — 웹/어드민(16건) 및 네이티브 안드로이드 앱(7건)",
    summary: "숙박 예약·여행 견적·쇼핑몰·구형 DB 이관 웹 16건과 Google Play 출시 안드로이드 앱 7건 개발 요약입니다.",
    links: [{ label: "참여 프로젝트 이력 (1p PDF)", href: "/docs/taeyoung-project-history.pdf" }],
    tabs: [
      {
        id: "web-reservation-erp",
        badge: "01",
        label: "웹·어드민 16건 & 안드로이드 앱 7건",
        items: [
          {
            tabLabel: "기관·예약·커머스 웹 & 안드로이드 앱",
            img: "/shots/busan-cidi.webp",
            alt: "부산 동의대 IT융합부품연구소 실제 운영 화면",
            caption: "<strong>부산 동의대 IT융합부품연구소 (<code>cidi.re.kr</code> · 클릭 시 확대)</strong> — 연구소 웹 및 자료·공지 관리 백오피스 구축 화면입니다.",
            meta: "Java · Android SDK · PHP · Go · MariaDB · Google Play 출시",
            title: "예약·견적·커머스·DB 이관 웹 16건과 결제 연동 네이티브 안드로이드 앱 7건",
            intro: "첫 실무에서 다양한 업종의 웹·백오피스와 네이티브 모바일 앱을 처음부터 출시까지 직접 만들며 기본기를 다진 시기입니다.",
            points: [
              {
                title: "숙박 예약 · 여행 견적 · 쇼핑몰 · 구형 DB 데이터 이관 (웹 16건)",
                desc: "맞춤 여행 견적(<code>여명여행</code>), 객실·캠핑 예약(<code>이화동·캠핑칸</code>), 쇼핑몰(<code>자연아 놀자</code>), 구형 DB 스키마 분석 및 이관(<code>부산 청년두드림</code>), 장학회 기부금 관리 등 16건을 구축했습니다.",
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
