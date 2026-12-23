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
    <text x="12" y="23" font-size="11.4" font-weight="700" fill="#FFFFFF">국가 · 통치 체제 (시대별 국가)</text>
    <text x="12" y="48" font-size="10.4" fill="#334155">· 시작~종료 존속 연도 분리</text>
    <text x="12" y="67" font-size="10.4" fill="#334155">· 국가 교체 vs 정권 교체 · 내각</text>
    <text x="12" y="86" font-size="10.4" fill="#334155">· 영토 변천 · 지리 · 조약 · 경제</text>

    <line x1="234" y1="59" x2="268" y2="59" stroke="#64748B" stroke-width="1.5" marker-end="url(#csErdArr)" />

    <rect x="272" y="6" width="254" height="106" rx="6" fill="#EEF2FF" stroke="#334687" stroke-width="1.5" />
    <rect x="272" y="6" width="254" height="26" rx="6" fill="#334687" />
    <text x="284" y="23" font-size="11.4" font-weight="700" fill="#FFFFFF">사건 (단일 · 대형 묶음 사건)</text>
    <text x="284" y="48" font-size="10.4" fill="#1E293B">· 상위 전쟁 · 시기 단계별 하위 트리</text>
    <text x="284" y="67" font-size="10.4" fill="#1E293B">· 앞선 원인 ↔ 이후 이어진 사건 연결</text>
    <text x="284" y="86" font-size="10.4" fill="#1E293B">· 참여 역할 · 참전 기록 · 양측 전력</text>

    <line x1="526" y1="59" x2="560" y2="59" stroke="#64748B" stroke-width="1.5" marker-end="url(#csErdArr)" />

    <rect x="564" y="6" width="228" height="106" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="564" y="6" width="228" height="26" rx="6" fill="#1E293B" />
    <text x="576" y="23" font-size="11.3" font-weight="700" fill="#FFFFFF">인물 · 가계 · 인간관계</text>
    <text x="576" y="48" font-size="10.3" fill="#334155">· 혈연 · 양자 입양 · 다중 배우자</text>
    <text x="576" y="67" font-size="10.3" fill="#334155">· 친밀·신뢰·권력 · 시기별 관계 변화</text>
    <text x="576" y="86" font-size="10.3" fill="#334155">· 직책 계승 · 생애 이동 · 동시대 비교</text>

    <line x1="792" y1="59" x2="826" y2="59" stroke="#64748B" stroke-width="1.5" marker-end="url(#csErdArr)" />

    <rect x="830" y="6" width="208" height="106" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="830" y="6" width="208" height="26" rx="6" fill="#1E293B" />
    <text x="839" y="23" font-size="10.9" font-weight="700" fill="#FFFFFF">조직 · 기업 · 군부대 · 정당 · 조약</text>
    <text x="840" y="48" font-size="10.3" fill="#334155">· 기업·일반 조직 vs 군부대·무기 분리</text>
    <text x="840" y="67" font-size="10.3" fill="#334155">· 정당 당명 변경 vs 합당·분당 계보</text>
    <text x="840" y="86" font-size="10.3" fill="#334155">· 조약 당사국·조항 · 사료 출처 근거</text>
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
    <text x="30" y="187" font-size="9.7" font-weight="700" fill="#0F172A">원클릭 로컬·DB 관리 GUI(hosts·3개 물리 DB·프로시저 자동 시딩) &amp; 보안 — AES-256-GCM 주민번호 암호화 · 서버 암호화 쿠키 · ULID 알림톡</text>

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
    <text x="748" y="161" font-size="9.3" fill="#475569">API 요청 양식 · 공용 ESLint · BuildKit --secret 주입</text>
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
    <text x="364" y="79" font-size="9.6" font-family="monospace" fill="#E2E8F0">● mariadb(3종) :53306  ● 구형 PHP :443    ● 법정PDF 서버 :3000</text>
    <text x="364" y="96" font-size="9.6" font-family="monospace" fill="#E2E8F0">● 요양 API :50001      ● 회계 API :50002  ● 센터웹 :8888 · 세무웹 :5173</text>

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
      "국가·사건·인물을 어떻게 테이블로 엮어 여러 화면으로 풀어냈는지, 입력 보조 AI와 보안은 어떻게 설계했는지 4개 주제로 정리했습니다.",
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
            caption: "<strong>시대별 3D 지구본 (실제 동작)</strong> — 기성 3D 지도 위젯 없이 <code>Three.js</code>와 <code>&lt;canvas&gt;</code> 텍스처로 대륙부터 공중 곡선까지 직접 구현했습니다.",
            meta: "Three.js · d3-geo · HTML Canvas · React",
            title: "기성 3D 지도 엔진 대신 Three.js로 직접 구현한 시대별 지구본",
            intro: "상용 3D 지도 엔진은 무겁고 타일 서버 의존도가 크며 기성 지구본 위젯은 정해진 점·선만 지원해 확장하기 어려웠습니다. 개인 3D 포트폴리오 사이트를 제작하며 다뤄 본 Three.js로 지구본·3D 전투 흐름도·3층 인과도까지 직접 구현했습니다.",
            points: [
              {
                title: "<code>&lt;canvas&gt;</code> 대륙 텍스처와 지구를 뚫지 않는 3D 베지어 곡선",
                desc: "외부 지도 서버 없이 세계 대륙·국경 <code>GeoJSON</code>을 <code>d3-geo</code>로 <code>&lt;canvas&gt;</code>에 그려 구체(<code>SphereGeometry</code>)에 입히고, 위경도를 3D 좌표로 변환해 거리에 비례해 공중으로 휘어지는 3D 곡선으로 지구를 뚫지 않는 연결선을 그렸습니다.",
              },
              {
                title: "법선 벡터 내적으로 뒷면 이름표 숨기기와 수도 사건 나선 배치",
                desc: "카메라 방향과 지표면 법선 벡터의 내적(<code>dot</code>)으로 지구 반대편 글자는 렌더링에서 빼서 버벅임을 막았고, 같은 수도 좌표에 몰린 사건 기둥들은 새로고침해도 위치가 유지되도록 황금각 나선 오프셋으로 펼쳐 배치했습니다.",
              },
            ],
          },
          {
            tabLabel: "정세 지도 · 영토 · 전선",
            img: "/shots/papyrus-reign-compare.webp",
            alt: "1918년 수장 지도 및 하단 16개국 동시 통치·교전·동맹 비교표 화면",
            caption: "<strong>정세 지도와 동시 통치 비교표 (클릭 시 확대)</strong> — 선택한 해의 각국 영토·재임 정상과 전쟁(적색)·동맹(청색) 관계를 지도와 표로 함께 보여줍니다.",
            meta: "Leaflet · GeoJSON + 기간 보유 테이블 · Spring Data JPA",
            title: "연도를 바꾸면 당시 각국 영토·통치자·전쟁선이 함께 바뀌는 세계 정세 지도",
            intro: "선택한 해에 어느 나라가 어느 땅을 다스렸고 누구끼리 전쟁·동맹 중이었는지를 보여주는 지도입니다. 현재 국경만 고정된 일반 지도 API로는 옛날 영토와 전선을 그릴 수 없어 데이터 구조와 렌더링 방식을 직접 설계했습니다.",
            points: [
              {
                title: "지역 경계(<code>GeoJSON</code>)는 1회 저장하고 보유 기간 테이블을 조합해 색칠",
                desc: "연도마다 국경을 통째로 저장하면 좌표 중복과 경계 빈틈이 생겨, 지역 폴리곤은 한 번만 저장해 두고 선택한 연도에 걸리는 보유 이력을 조회해 국가 색상을 입혔습니다. 공국의 직접 통치와 상위 왕국의 종주권은 같은 색상 계열 명도로 구분했습니다.",
              },
              {
                title: "사건·조약 기간에서 그해 유효한 국가 쌍만 뽑아 <code>Leaflet</code> 곡선 렌더링",
                desc: "지도용 전선을 따로 적지 않고 등록된 사건의 진영 참여 기간과 동맹 조약 기간을 읽어 그해 유효한 교전·동맹 쌍만 두 수도 사이 곡선으로 그렸으며, 유럽처럼 밀집한 곳은 줌 배율에 따라 요약 이름표와 카드로 전환되게 했습니다.",
              },
            ],
          },
          {
            tabLabel: "정부 · 내각 · 부처",
            img: "/shots/papyrus-government-era.webp",
            alt: "트럼프 2기 행정부부터 20세기 내각까지 이어지는 정부·내각·부처 화면",
            caption: "<strong>정부 · 내각 · 중앙부처 아카이브 (클릭 시 확대)</strong> — 현대 행정부부터 과거 내각까지 재임 막대, 각료 구성, 재임 중 사건이 이어집니다.",
            meta: "Spring Data JPA · React Router Layout Route · 조회 건수(60건) 분리",
            title: "역대 행정부·내각·부처를 한곳에 묶은 국가 상세와 13개 하위 탭 조회 설계",
            intro: "트럼프 2기 행정부 같은 현대 내각부터 과거 내각까지 역대 수반의 재임 기간, 각료 구성, 중앙부처 변천, 재임 중 일어난 사건을 한 화면에서 이어 보는 아카이브입니다.",
            points: [
              {
                title: "나라 자체가 바뀐 교체와 정권 교체를 구분해 통치 대수 연결",
                desc: "왕조나 국가 자체가 바뀐 교체와 같은 나라 안의 정권 교체를 구분해 저장해서, 연표에서 ‘제몇 대 대통령·총리’를 이어 셀지 새로 시작할지 기준이 어긋나지 않게 설계했습니다.",
              },
              {
                title: "상단 요약은 유지한 채 하위 탭만 전환하고 대량 목록은 <code>60건</code>씩 분리 조회",
                desc: "국가 상세의 13개 하위 탭을 옮길 때 상단 국가 요약 영역은 다시 불러오지 않도록 화면 경로(<code>Layout Route</code>)를 나누고, 관련 사건·인물이 수백 건씩 연결된 나라는 먼저 보여줄 <code>60건</code> 조회와 전체 건수(<code>count</code>) 계산을 분리해 응답 속도를 맞췄습니다.",
              },
            ],
          },
          {
            tabLabel: "정당 이념 · 계보",
            img: "/shots/papyrus-party-detail.webp",
            alt: "정당 이념 스펙트럼 및 존속기간·선거·내각·계보 연결 화면",
            caption: "<strong>정당 · 정치 세력 계보 (클릭 시 확대)</strong> — 이념 스펙트럼과 참여 선거·내각, 당명 변경과 합당·분당 계보를 함께 보여줍니다.",
            meta: "Spring Data JPA · MySQL 이력·계보 테이블 분리",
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
            tabLabel: "조약 · 영토 이전",
            img: "/shots/papyrus-treaties.webp",
            alt: "조약 및 국제협약 목록 표 화면",
            caption: "<strong>조약 · 국제협약 목록 (클릭 시 확대)</strong> — 체결 당사국, 발효·파기 상태, 세부 조항과 앞뒤 사건이 양방향으로 이어집니다.",
            meta: "Spring Data JPA · MySQL 조약·영토 테이블 연동",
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
            meta: "MySQL 8 · Spring Data JPA · Flyway",
            title: "여러 시각화 화면이 함께 쓰는 관계형 DB 스키마 설계 방식",
            intro: "지도용 데이터, 가계도용 JSON을 화면마다 따로 만들지 않고, 국가·사건·인물·조직을 기간과 역할이 달린 외래키(ID)로 묶어 둔 중심 테이블 구조입니다.",
            points: [
              {
                title: "컬럼이나 JSON부터 덧붙이지 않고 시간 변화 여부부터 구분",
                desc: "새 기능을 넣을 때 급하게 컬럼부터 늘리지 않고, 시간에 따라 이력이 남는 값인지 다른 테이블과 ID로 이어질 대상인지를 먼저 따져 설계 메모로 정리한 뒤 <code>Flyway</code>로 반영했습니다.",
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
                title: "위경도(<code>X, Z</code>)와 시점 비율 높이(<code>Y</code>) 매핑 및 원근·직교 카메라 전환",
                desc: "<code>Three.js</code> 바닥(<code>X, Z</code>)에는 위경도 좌표를, 높이(<code>Y</code>)에는 전체 전쟁 기간 중 발생 시점 비율을 매핑해 기둥과 이동 곡선을 세우고, 카메라 위치와 원근·직교 투영을 전환해 입체 흐름·위(평면 지도)·옆(시간순 연표)을 한 캔버스에서 오가게 했습니다.",
              },
              {
                title: "단기 교전과 수년짜리 전쟁 모두 한 화면에 들어오도록 높이 정규화",
                desc: "며칠 동안 집중된 교전과 수년짜리 장기전 모두 기둥이 화면 밖으로 치솟거나 바닥에 납작하게 붙지 않도록 전체 기간 대비 높이 스케일을 정규화해 맞췄습니다.",
              },
            ],
          },
          {
            tabLabel: "참여국 역할 · 정상 비교",
            img: "/shots/papyrus-event-actors.webp",
            alt: "2025 이란-이스라엘 12일 전쟁 참여국 역할 및 당시 수장 비교 화면",
            caption: "<strong>참여국 역할 분리와 당시 수장 비교 (클릭 시 확대)</strong> — 당사국을 <code>주도·중재·관찰·피해</code>로 나누고 당시 각국 정상을 나란히 보여줍니다.",
            meta: "Spring Data JPA · 사건 기간 × 통치자 재임 교차 조회",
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
            tabLabel: "전쟁 내 전투 흐름 · 참전 기록",
            img: "/shots/papyrus-event-wardecl.webp",
            alt: "동부전선 전체 전쟁 내 진행 위치 표시 바 및 개전·참전 기록 화면",
            caption: "<strong>전쟁 내 진행 위치 바와 참전 기록 (클릭 시 확대)</strong> — 큰 전쟁 속 현재 전투 위치(<code>11건 중 5번째</code>)와 기습·선전포고·동맹 참전 경위를 보여줍니다.",
            meta: "Spring Data JPA · IN 묶음 조회 · 양방향 테이블 연동",
            title: "개별 전투에서 전체 전쟁 흐름을 잇는 상단 진행 바와 연관 목록 묶음 조회",
            intro: "개별 전투 화면 상단에 전체 전쟁 중 몇 번째 전투인지 진행 바를 띄워 앞뒤 전투로 바로 넘어가고, 각 나라가 어떤 경위로 참전했는지 함께 보는 화면입니다.",
            points: [
              {
                title: "여러 하위 목록을 함께 읽을 때 생기는 JPA 제약과 <code>N+1</code>을 푼 <code>IN</code> 묶음 조회",
                desc: "사건 상세는 하위 전투·참여국·인물·진영 등 여러 일대다(<code>@OneToMany</code>) 목록을 동시에 읽습니다. 한꺼번에 <code>Fetch Join</code>할 때 나는 예외와 <code>N+1</code> 쿼리를 피하도록 단건 정보와 다중 목록(<code>IN</code> 묶음 조회)을 나누어 읽게 설계했습니다.",
              },
              {
                title: "전쟁 안에서는 발생 순서로 흐름을 고정하고 각 나라 전쟁사와 양방향 연결",
                desc: "전체 목록을 최신순으로 보더라도 전쟁 하나에 들어오면 실제 일어난 순서(<code>과거 → 최신</code>)로 진행 바가 이어지게 했고, 선전포고·기습·동맹 참전 기록은 별도 테이블로 두어 각 국가의 전쟁사 탭에서도 모아 볼 수 있게 연결했습니다.",
              },
            ],
          },
          {
            tabLabel: "양측 전력 · 손실률",
            img: "/shots/papyrus-evidence.webp",
            alt: "양측 진영 동원 병력 및 손실률 나비형 비교 막대 그래프",
            caption: "<strong>양측 전력·손실률 비교 그래프 (클릭 시 확대)</strong> — 동원 병력과 손실 구성, 우세 배수, 사료별 추정 범위를 함께 비교합니다.",
            meta: "MySQL 진영·국가별 수치 분리 · 사료 출처 연결",
            title: "진영·국가별 병력·피해 테이블 분리와 사료별 추정 범위를 살린 비교 그래프",
            intro: "맞붙은 양측 진영의 동원 병력·장비·사상자 규모와 어느 쪽이 몇 배 많았는지를 가운데 축 기준 양방향 막대그래프로 비교하고, 기록 출처까지 함께 확인하는 화면입니다.",
            points: [
              {
                title: "사건 테이블의 숫자 칸 하나 대신 진영·참여국별로 나누어 저장한 전력 구조",
                desc: "병력이나 사상자 수를 사건 테이블에 숫자 하나로만 두면 어느 진영·국가 수치인지 나눌 수 없고 큰 전쟁에서 하위 전투 수치를 모을 수도 없습니다. 수치를 <code>진영 · 참여국</code> 단위로 분리해 개별 전투부터 상위 전쟁 전체 비교까지 이어지게 설계했습니다.",
              },
              {
                title: "사료마다 다른 기록 범위와 ‘최소 얼마 이상’ 추정치를 함께 담는 그래프",
                desc: "전쟁 기록은 사료마다 병력·피해 추산치가 다른 경우가 많아 숫자 하나만 강제하지 않고, 출처(<code>Source</code>)와 최소·최대 범위·하한선(<code>이상</code>)을 함께 저장해 그래프에서도 확정 수치와 추정 범위를 구분해 볼 수 있게 만들었습니다.",
              },
            ],
          },
          {
            tabLabel: "3층 인과 관계도",
            img: "/shots/papyrus-mindmap-3d.webp",
            alt: "3층 입체 사건 인과 관계도 화면",
            caption: "<strong>3층 입체 인과 관계도 (클릭 시 확대)</strong> — 바닥(하위 소속) · 공중 곡선(원인→결과) · 상단 위성(공통 인물)으로 선 겹침을 나눴습니다.",
            meta: "Three.js · @xyflow/react · 최단 연결 경로 탐색",
            title: "하위 100여 건 사건의 선 겹침을 세 번 고쳐 그린 3층 인과 관계도",
            intro: "수십~수백 개 세부 사건이 얽힌 큰 사건에서 하위 소속 구조와 앞뒤 원인→결과 흐름, 여러 사건에 걸친 공통 인물을 따라가는 관계도입니다.",
            points: [
              {
                title: "Force 그래프 실패 후 소속 트리 고정과 인과 연결 사건 필터로 1차 정리",
                desc: "처음에 물리 Force 그래프로 띄웠더니 아직 인과선이 없는 사건들이 섬처럼 흩어졌고, 100여 개 마디를 평면에 다 펼치니 글자가 점처럼 작아졌습니다. 소속 트리를 뼈대로 고정한 뒤 큰 시기 단계별 접기와 원인·결과 선이 이어진 사건만 추려 보는 필터로 먼저 정리했습니다.",
              },
              {
                title: "<code>Three.js</code> Y축 3층 높이 배치와 BFS 최단 인과 경로 탐색",
                desc: "평면(<code>@xyflow/react</code>)에서는 소속 가지와 인과선이 겹쳐서, <code>Three.js</code>로 같은 그래프를 Y축 3개 높이(바닥 소속 · 중간 인과 아치선 · 상단 공통 인물)로 배치하고 너비 우선 탐색(BFS)으로 두 사건 사이 연결 경로만 강조되게 구현했습니다.",
              },
            ],
          },
        ],
      },
      {
        id: "genealogy",
        badge: "03",
        label: "인물 가계도·촌수 · 인간관계 기록",
        items: [
          {
            tabLabel: "인간관계 · 시기별 변화",
            img: "/shots/papyrus-human-relations.webp",
            alt: "현대 인물 상세 및 인간관계 등록(일반/스승-제자, 친밀도 -2~+2, 신뢰·권력 분리, 태그·근거 사건) 화면",
            caption: "<strong>현대 인물 상세 &amp; 인간관계 기록 화면 (클릭 시 확대)</strong> — 친밀·신뢰·권력·격식(<code>-2~+2</code>) 구분과 시기별 변화, 계기 사건 연결을 지원합니다.",
            meta: "Spring Data JPA · React · 중첩 인물 등록 모달",
            title: "친밀·신뢰·권력·격식(-2~+2)과 시간에 따른 변화까지 남기는 인간관계",
            intro: "가족 밖 인물 관계를 ‘동료·라이벌’ 한 단어로만 적지 않고, 서로 얼마나 가까운지·신뢰하는지·누가 우위에 있는지와 시간에 따라 달라진 관계까지 기록하는 화면입니다.",
            points: [
              {
                title: "친밀도·신뢰도·권력·격식을 따로 나누고 단방향 시점 지원",
                desc: "스승–제자 계보와 일반 관계를 구분하고 네 가지 수치를 각각 <code>-2 ~ +2</code>로 조정해 <em>“겉으론 가깝지만 속으론 경계하는 관계”</em>나 한쪽만 견제하는 관계도 표현할 수 있게 했습니다.",
              },
              {
                title: "동지에서 정적으로 바뀐 시기 기록과 새 인물 바로 추가",
                desc: "관계가 달라진 시점과 계기가 된 사건을 기간별로 남길 수 있고, 아직 DB에 없는 상대 인물은 작성하던 창을 닫지 않고 그 위 작은 창에서 바로 만들어 연결할 수 있습니다.",
              },
            ],
          },
          {
            tabLabel: "가계도 구현(카드·♥·SVG)",
            img: "/shots/papyrus-genealogy-multi.webp",
            alt: "다중 배우자 하트 결합 및 입양 가계도 화면",
            caption: "<strong>다중 배우자(<code>♥</code>)·입양 가계도 구현 (클릭 시 확대)</strong> — React 카드·하트 배지와 픽셀 폭을 공유하는 SVG <code>&lt;path&gt;</code> 분기선으로 그렸습니다.",
            meta: "React Flexbox 카드/하트(♥) + 픽셀 공유 SVG <path> · MySQL 세대 묶음 조회",
            title: "React 카드·부부 하트(♥)와 픽셀 공유 SVG 선으로 직접 구현한 가계도와 촌수",
            intro: "기성 트리 라이브러리는 부부 하트(♥) 결합·재혼 배우자·이복형제를 지원하지 않아, 인물 카드와 하트 배지는 React(Flexbox)로 놓고 세대 분기선·형제 선은 픽셀 단위 SVG <path>로 직접 그려 맞췄습니다.",
            points: [
              {
                title: "단일 픽셀 폭 공유, 다중 배우자 <code>♥</code> 묶음선과 이복형제 점선 오버레이",
                desc: "자손 수로 계산한 동일 픽셀 폭을 HTML 칸 넓이와 SVG <code>&lt;path&gt;</code> 좌표에 함께 넣어 맞추고, 다중 배우자는 각 카드 중앙에서 모으는 <code>]</code> 선과 <code>♥</code>로, <code>[자녀 ♥ 배우자]</code> 칸은 친자녀 중심까지만 선을 끊고 <code>translateX</code>로 정렬했습니다. 형제는 실측 좌표(<code>useLayoutEffect</code>) 오버레이로 친형제 실선과 이복형제 점선의 높이를 나눴습니다.",
              },
              {
                title: "중복 조상 접기, 혈연·입양 촌수 계산과 한 세대씩 묶어 조회",
                desc: "친족 혼인으로 양쪽에 두 번 나오는 조상은 가지를 접어 반복을 막고, 친손자이자 양자인 경우 <code>‘손자 · 양손자 · 2촌’</code>을 함께 표시합니다. 별도 그래프 DB 없이 MySQL에서 한 세대씩 묶어 조회(최대 6번)해 빠르게 불러왔습니다.",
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
            tabLabel: "신규 등록 초안 · 동명이인 검증",
            img: "/shots/papyrus-event-form.webp",
            alt: "신규 사건 등록 시 AI 초안 반영 및 동명이인·미등록 확인 배너 화면",
            caption: "<strong>신규 등록 AI 초안 및 확인 배너 (클릭 시 확대)</strong> — 확실히 일치하는 데이터만 바로 잇고 동명이인·미등록 후보는 상단에 따로 안내합니다.",
            meta: "Spring Boot · Gemini API · DB 트랜잭션과 AI 호출 분리",
            title: "기사로 초안은 채우되, 동명이인과 시대가 다른 나라는 서버가 다시 확인",
            intro: "기사를 붙여 넣으면 AI가 글 속 인물·국가 이름을 뽑아 우리 DB에 이미 등록된 데이터와 자동으로 이어 주면서, 엉뚱한 데이터에 잘못 연결되지 않게 한 번 더 거르는 화면입니다.",
            points: [
              {
                title: "비슷한 외래어 표기는 찾되 짧은 한국 이름·동명이인·시대는 연도로 구분",
                desc: "표기가 조금 다른 외래어 이름은 찾아 중복 생성을 막되, <code>김민수·김민주</code> 같은 3글자 이름이 묶이지 않게 4글자 이상만 허용했습니다. 동명이인·부자(<code>Jr.</code>)·시대별 동명 국가는 사건 연도와 대조하고 헷갈리면 상단 확인 배너로 빼서 직접 고르게 했습니다.",
              },
              {
                title: "긴 AI 대기 동안 DB 연결 분리와 한도 초과 시 예비 모델 자동 전환",
                desc: "<code>10~25초</code> 걸리는 AI 응답을 기다리는 동안 DB 연결을 계속 잡고 있지 않도록 분리해 다른 조회가 멈추지 않게 했고, 쓰던 모델의 사용 한도가 차거나 요청이 몰리면 자동으로 다음 예비 모델로 넘어가게 만들었습니다.",
              },
            ],
          },
          {
            tabLabel: "작성 중인 글 빈칸 채우기",
            img: "/shots/papyrus-gap-fill.webp",
            alt: "작성 중인 문서에서 비어 있는 칸만 요청해 채우는 화면",
            caption: "<strong>작성 중인 문서의 빈칸만 채우기 (클릭 시 확대)</strong> — 이미 적어 둔 제목·개요는 요청 양식에서 빼서 기존 글을 덮어쓰지 못하게 막습니다.",
            meta: "Spring Boot · 빈 항목만 응답 양식 생성 · 되돌리기(Undo)",
            title: "이미 직접 적어 둔 글은 건드리지 못하게 비어 있는 칸만 추려 AI에 요청",
            intro: "문서를 절반쯤 직접 작성한 뒤 나머지 빈칸만 AI로 마저 채울 때, 사람이 다듬어 둔 제목이나 줄거리를 AI가 멋대로 고쳐 쓰지 못하도록 막은 기능입니다.",
            points: [
              {
                title: "말로만 주의 주는 대신 이미 적힌 칸은 요청 양식에서 아예 제외",
                desc: "모든 칸을 열어 두고 프롬프트로만 <em>“기존 글은 고치지 마”</em>라고 하면 써 둔 문장까지 다시 고쳐 줄 때가 있어, 이미 글이 적힌 칸은 AI에게 보내는 응답 양식에서 아예 빼 버리고 비어 있는 칸만 채워 받도록 막았습니다.",
              },
              {
                title: "화면 확인 후 1클릭 되돌리기와 긴 답변 중간 잘림 구분 처리",
                desc: "채워진 값을 바로 저장하지 않고 화면에서 확인한 뒤 버튼 하나로 되돌릴 수 있게 했으며, 받아야 할 글이 길어 중간에 잘린 경우는 AI 서버 고장과 구분해 성능이 낮은 모델로 밀려나지 않게 처리했습니다.",
              },
            ],
          },
          {
            tabLabel: "등록된 사건 내 원인 추천",
            img: "/shots/papyrus-causal-ai.webp",
            alt: "DB에 실제 등록된 관련 사건 안에서만 고르는 원인 사건 추천 화면",
            caption: "<strong>DB에 실제 등록된 사건 안에서만 고르는 원인 추천 (클릭 시 확대)</strong> — 없는 사건을 지어내지 못하게 관련 등록 사건 목록 안에서만 고릅니다.",
            meta: "Spring Boot · MySQL 관련 사건 사전 조회 · Gemini API",
            title: "DB에 없는 사건을 지어내지 못하도록 실제 등록된 사건 안에서만 원인 추천",
            intro: "편집 중인 사건의 앞선 원인과 이후 이어진 사건을 추천받을 때, 클릭하면 바로 해당 사건으로 넘어갈 수 있도록 실제 DB에 있는 사건만 추천하게 만든 화면입니다.",
            points: [
              {
                title: "자유 작성 대신 DB에서 먼저 추린 실제 관련 사건 목록만 전달",
                desc: "원인 사건을 AI에게 자유롭게 적으라고 했더니 그럴듯하지만 우리 DB에는 없는 사건 제목을 지어내 링크를 걸 수 없었습니다. 호출 전에 DB에서 시기와 국가가 겹치는 실제 사건 목록만 먼저 뽑아 주고 그 안에서만 고르게 바꿨습니다.",
              },
              {
                title: "추천 이유를 읽어 본 뒤 맞는 사건만 체크해 양방향 연결",
                desc: "자동으로 바로 저장하지 않고 각 사건이 왜 원인과 결과인지 적힌 설명을 화면에서 읽어 본 뒤, 맞는 항목만 골라 양쪽 사건에서 서로 이어지게 반영합니다.",
              },
            ],
          },
          {
            tabLabel: "참전 군부대 분리 배치",
            img: "/shots/papyrus-military-orbat.webp",
            alt: "일반 기업·기구와 분리된 참전 군부대 진영 배치 화면",
            caption: "<strong>참전 군부대 진영 배치 (클릭 시 확대)</strong> — 기업·국제기구와 성격이 다른 함대·사단을 전용 테이블로 분리해 양측 진영에 배치합니다.",
            meta: "Spring Data JPA · MySQL 군부대·진영 편성 테이블 분리",
            title: "전쟁 기사의 함대·사단이 일반 기업 목록에 섞이지 않게 전용 테이블로 분리 배치",
            intro: "전쟁·분쟁 문서에서 추출되는 함대·사단·군단을 일반 기업·국제기구 테이블과 섞지 않고, 소속 국가와 양측 교전 진영 아래로 바로 배치하는 기능입니다.",
            points: [
              {
                title: "군종·상하위 편제·참전 진영을 담는 군부대 전용 테이블과 추출 칸 분리",
                desc: "군부대는 일반 기업·기구와 달리 육·해·공 군종과 상하위 부대 관계, 어느 교전 진영에 투입됐는지를 함께 다뤄야 합니다. 일반 조직 테이블과 분리해 전용 테이블과 AI 추출 항목을 따로 두어 진영 전투서열표로 바로 이어지게 설계했습니다.",
              },
              {
                title: "여러 나라에 똑같이 있는 부대 이름(<code>제1사단</code>)을 소속 국가별로 구분",
                desc: "미국·독일·한국 등 여러 나라에 같은 이름의 <code>제1사단 · 제7함대</code>가 있어 이름만으로는 다른 나라 부대와 섞이기 쉽습니다. 소속 국가 외래키와 국가명 표기 규칙을 함께 두어 각 나라 부대가 맞는 진영으로 들어가게 했습니다.",
              },
            ],
          },
          {
            tabLabel: "외부 AI 보안 · 개발 규칙",
            img: "/shots/papyrus-dev-worklog.webp",
            alt: "외부 AI 연동 보안 및 설계 검토 이력 화면",
            caption: "<strong>설계 검토 및 보안 점검 기록 (클릭 시 확대)</strong> — 외부 AI 전송 전 개인정보 가림 처리, 조회·편집 API 분리, 설계·테스트 순서를 관리합니다.",
            meta: "권한 기본 차단 · 개인정보 가림 처리 · API 경로 분리 · Flyway · JUnit 5",
            title: "외부 AI 연동·공개 운영을 대비한 보안 설계와 기존 코드를 지키는 작업 규칙",
            intro: "외부 AI API를 붙이고 서비스를 공개 운영할 때 생길 수 있는 개인정보 유출·요금 남용·데이터 변조를 막고, AI 코딩 시 기존 구조가 깨지지 않게 세운 기준입니다.",
            points: [
              {
                title: "권한 기본 차단, 전송 전 개인정보 가림 처리, 조회·편집 API 분리",
                desc: "권한 설정이 빠진 API는 기본적으로 접근을 막고 토큰 유효 시간을 짧게(<code>15분</code>) 두었으며, 외부 AI로 원문을 보내기 전 연락처·비공개 정보를 먼저 가리는 필터와 일반 조회 화면에서 편집·AI 호출 경로를 분리해 요금 유출과 데이터 변조를 막았습니다.",
              },
              {
                title: "설계 메모 먼저 정리 → <code>Flyway</code> DB 이력 보존 → <code>JUnit 5</code> 테스트 확인",
                desc: "코드부터 바로 생성하지 않고 기존 테이블 재사용 여부와 영향 범위를 문서로 먼저 정리한 뒤, 이미 적용된 DB 마이그레이션(<code>Flyway</code>) 파일 수정 금지와 작은 단위 타입 검사·<code>JUnit 5</code> 테스트 통과 후 반영하는 순서를 지켰습니다.",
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
            meta: "Git 단일 루틴 파일(2.8만 줄) · mysqldump Diff · Prisma · Kysely",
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
            meta: "/api/v2 경로 분기 · 요양·회계 NestJS 서버 · MariaDB 3개 물리 DB 분리",
            title: "매일 센터가 쓰는 서비스를 멈추지 않고 옮긴 경로 분기와 DB 분리 구조",
            intro: "전국 요양기관이 매일 출결·돌봄 기록과 청구를 처리하는 서비스라 개발을 멈추고 처음부터 다시 짜는 방식은 선택할 수 없었습니다.",
            points: [
              {
                title: "기존 PHP와 <code>/api/v2</code> <code>NestJS</code> 공존으로 운영 중단 없는 이관",
                desc: "앞단 라우팅에서 <code>/api/v2/*</code> 요청만 새 <code>NestJS</code> 서버로 보내도록 길을 터 두고, 모바일 확장이 급하거나 수정이 잦은 등·하원 출결(송영)·공단 청구·회계 도메인부터 순차적으로 옮겨 기존 센터 업무가 끊기지 않게 했습니다.",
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
            meta: "NestJS · Passport 멀티 JWT · Reflector 메뉴 권한 가드 · 멀티 물리 DB",
            title: "웹 도메인에 묶여 있던 파일 세션을 걷어내고 모바일·스마트 재활 기기로 확장",
            intro: "기존 PHP 파일 세션은 센터 PC 웹 도메인 하나에서만 동작해 모바일 앱과 외부 기기 확장이 막혀 있었습니다. 서비스별 독립 로그인과 외부 기기 DB 연동을 새로 짰습니다.",
            points: [
              {
                title: "4개 서비스별 독립 로그인(JWT)과 계정별 메뉴 접근 권한 확인",
                desc: "보호자 앱·스마트 재활 기기·세무대행 웹·관리자 웹별로 로그인 토큰과 갱신 방식을 따로 분리하고, 세무대행 웹은 계정마다 허용된 메뉴 권한을 서버에서 매 요청마다 확인해 권한 없는 API 호출을 차단했습니다.",
              },
              {
                title: "별도 물리 DB에 쌓이는 스마트 측정 키오스크·보행 재활 기록 통합",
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
            title: "오픈 API 없는 건보공단 서식 이중 입력 해소와 현장 동시 입력 충돌 해결",
            intro: "국민건강보험공단 장기요양 업무포털은 외부 연동 API를 제공하지 않아 사회복지사가 공단과 ERP 양쪽에 똑같은 일정과 수급자 정보를 두 번 입력하던 문제를 푼 기능입니다.",
            points: [
              {
                title: "공단 구·신양식 헤더 자동 판별과 4종 서식 양방향 연동",
                desc: "공단 포털의 계약자·청구상세·급여계획·근무일정표 엑셀 양식이 개편될 때도 헤더 구성을 보고 구/신양식을 자동 구분해 읽고, 센터 일정도 공단 업로드용 파일로 바로 내보내게 구현했습니다.",
              },
              {
                title: "동시 클릭 시 덮어쓰이던 등·하원 차량(송영) 승하차 API 분리와 전자동의서",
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
            title: "복잡한 장기요양 본인부담금 계산과 실제 센터 데이터 기반 자동 대조 테스트",
            intro: "장기요양 본인부담금은 등급·시간별 고시 수가에 감경 비율, 기초수급 여부, 월 한도액 초과분 100% 부담까지 얽혀 있어, 10원만 틀려도 센터 수납 사고로 이어집니다.",
            points: [
              {
                title: "실운영 센터 수십 건을 정답 비교 통합 테스트로 구축",
                desc: "등급·감경·기초수급·등급외·한도 초과가 섞인 실제 센터 케이스들을 통합 테스트로 만들고 기존 청구 결과와 전수 비교해, 서식이나 규칙을 고칠 때마다 CI에서 금액이 맞는지 자동 검사했습니다.",
              },
              {
                title: "새로 바뀐 공단 엑셀 양식의 기관 지원금 분리 규칙까지 출시 전 검증",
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
                title: "런타임 흰 화면 오류 사전 차단과 원본 변이를 막는 린트 규칙 정착",
                desc: "잘못된 필드 참조로 운영 중 화면이 멈추던 런타임 오류를 빌드 단계에서 미리 잡게 바꿨고, <code>info·data</code> 같은 모호한 변수명이나 배열·객체 원본을 직접 변이시키는 코드를 공용 린트 규칙으로 막아 재발을 차단했습니다.",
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
            meta: "Next.js @react-pdf/renderer · AES-256-GCM · 서버 암호화 쿠키(iron-session) · ULID + 429 잠금",
            title: "장애가 잦던 구형 PDF 출력기 단계 전환과 어르신·종사자 민감정보 보호",
            intro: "구형 PHP에서 40여 종 문서를 가상 화면(wkhtmltopdf)으로 찍어내며 생기던 좀비 프로세스와 직인 밀림을 고치고, 의료·급여 개인정보 보호를 강화한 작업입니다.",
            points: [
              {
                title: "40여 종 중 법적 규격이 민감한 핵심 서식 20종부터 벡터 PDF로 전환",
                desc: "무리하게 전체를 한 번에 바꾸지 않고 출력 빈도가 높고 양식 오차에 민감한 법정 별지·급여명세서·인건비 비율 증명서 20종부터 <code>@react-pdf/renderer</code> 벡터 PDF와 청크 분할 출력으로 옮겨 좀비 프로세스와 표 밀림을 없앴습니다.",
              },
              {
                title: "주민번호 암호화·기본 마스킹과 비로그인 알림톡 명세서 보호",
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
            meta: "NestJS · Prisma · React 19 · @biz/api-sdk",
            title: "요양기관과 세무대행사가 함께 쓰는 회계·세무·4대보험 플랫폼 단독 구축",
            intro: "기존 서비스는 돌봄 기록과 공단 청구만 다루고 기관 회계·급여·세무 신고는 엑셀이나 외부 프로그램으로 따로 처리해야 해서, 이를 한곳에서 끝내도록 새로 단독 구축한 플랫폼입니다.",
            points: [
              {
                title: "외주 초기 시안 이후 회계·세무 백엔드와 세무대행 웹 전 과정 직접 구축",
                desc: "초기 화면 시안 이후 사내 개발을 전담해 예결산·결의서·원천세·연말정산·4대보험(취득·상실·보수총액) 백엔드 서버와 여러 요양기관을 한꺼번에 맡아 기장하는 세무대행 파트너 웹을 직접 구축했습니다.",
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
            caption: "<strong>공동인증 보안툴킷 서버 모듈 설치·검수 확인서 (클릭 시 확대)</strong> — Java · 리눅스 네이티브(<code>JNI</code>) 보안툴킷 기반 전자서명 검증 및 인증서 관리 서버입니다.",
            meta: "Java 21 · Maven · Tomcat 11 · 공인인증 보안툴킷(JNI) · AES 암호화",
            title: "Node.js에서 돌릴 수 없는 인증기관 모듈을 위해 따로 구축한 Java · Tomcat 서버",
            intro: "세무 대행과 정부 시스템 연계를 위해 각 요양기관의 공동인증서(.pfx)를 웹에서 전자서명 검증 후 안전하게 수집·보관해야 해서 구축한 전용 인증 서버입니다.",
            points: [
              {
                title: "Java · C 라이브러리(<code>JNI</code>) 전용 보안툴킷을 <code>Tomcat 11</code> 컨테이너로 분리",
                desc: "인증기관 서버 보안툴킷(Java 라이브러리 + 리눅스 C 네이티브 모듈)이 Java 전용이라 <code>NestJS(Node.js)</code> 안에서는 실행할 수 없었습니다. 그래서 <code>Java 21 + Maven + Tomcat 11</code> 서블릿 서버를 별도 Docker 컨테이너로 직접 개발해 전자서명 검증과 기관별 <code>.pfx</code> 보관을 처리했습니다.",
              },
              {
                title: "인증서 비밀번호 <code>AES</code> 암호화 보관과 조회 응답 평문 차단",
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
            title: "삼켜지던 에러 XML 복원과 ARIA-256 패딩 직접 구현으로 통과한 27개 정부 인증",
            intro: "요양기관이 회계·인사 데이터를 보건복지부 사회서비스정보시스템(W4C)에 따로 수기 업로드하지 않고 클릭만으로 바로 전송할 수 있게 만든 27개 정부 표준연계 모듈입니다.",
            points: [
              {
                title: "라이브러리가 버리던 원시 <code>Fault XML</code> 복원과 가이드 누락 항목 확인",
                desc: "연계 테스트 중 정부 서버가 오류를 반환할 때 <code>nestjs-soap</code>이 원문 XML을 삼켜 버려 왜 거부됐는지 알 수 없었습니다. 원시 <code>Fault XML</code> 복원 파서를 직접 짜서 거부 사유를 확인하고, 공식 가이드 문서에 빠져 있던 필수 항목은 사회보장정보원 담당자와 요청 패킷을 대조해 확정했습니다.",
              },
              {
                title: "정부 수신 서버 규격에 맞춘 <code>ARIA-256</code> 공백(<code>0x20</code>) 패딩 구현",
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
                title: "본인이 모집한 하위 라인 매출만 보이도록 권한을 나누고 요율 이력 분리",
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
            title: "바우처 결제 원장으로 근로기준법 제수당과 기관 수지를 시뮬레이션한 ‘일가다’",
            intro: "장애인 활동지원 등 바우처 기관은 결제된 바우처 시간으로 수입이 들어오지만 활동지원사에게는 근로기준법상 주휴·야간·연차 수당을 챙겨 줘야 해서, 그 차액과 기관 수지를 자동 계산해 주는 노무 정산 시스템입니다.",
            points: [
              {
                title: "구·신규 단말기 원장 호환과 국비·지방비 같은 날 중복 일수 처리",
                desc: "단말기 개편 전후 엑셀 원장을 모두 읽게 만들고, 하루에 국비와 시도·시군구비 바우처를 함께 썼을 때 전체 근무일수 중복은 빼면서도 지방비 근무일수가 <code>0일</code>로 사라지지 않도록 노무 자문사와 우선순위 규칙 및 과오반납 차감을 확정해 반영했습니다.",
              },
              {
                title: "자정을 넘기는 야간·휴일 근무 시간 분리와 바우처 대비 법정수당 차액 산출",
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
