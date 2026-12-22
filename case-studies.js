/**
 * 프로젝트별 상세 설계·문제 해결 기록(Case Study Drawer).
 *
 * 메인 페이지 우측 컬럼(50% 폭)은 컴팩트 미디어 탭과 핵심 역할 요약만 두고,
 * 전체 구조도(SVG), 실제 동작 루프 영상, 검토한 설계 대안과 트러블슈팅 코드는 이 모듈에서 지연 로드해 보여준다.
 */

const PAPYRUS_ERD_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>파피루스 핵심 도메인 외래키(ID) 연결 구조 (MySQL 테이블)</strong>
    <span>시대별 지도 · 가계도 · 인과 관계도 · 진영 편성이 함께 참조하는 중심 테이블</span>
  </div>
  <svg viewBox="0 0 1040 116" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="파피루스 핵심 도메인 외래키 구조도">
    <defs>
      <marker id="csErdArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748B" />
      </marker>
    </defs>
    <rect x="2" y="6" width="230" height="104" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="2" y="6" width="230" height="26" rx="6" fill="#1E293B" />
    <text x="12" y="23" font-size="11.5" font-weight="700" fill="#FFFFFF">Country · Polity (시대별 국가)</text>
    <text x="12" y="48" font-size="10.5" fill="#334155">· startYear ~ endYear 존속 기간</text>
    <text x="12" y="67" font-size="10.5" fill="#334155">· 국가 교체 vs 정권 교체 구분</text>
    <text x="12" y="86" font-size="10.5" fill="#334155">· TerritoryPeriod 영토 이동 기간</text>

    <line x1="232" y1="58" x2="268" y2="58" stroke="#64748B" stroke-width="1.5" marker-end="url(#csErdArr)" />

    <rect x="272" y="6" width="254" height="104" rx="6" fill="#EEF2FF" stroke="#334687" stroke-width="1.5" />
    <rect x="272" y="6" width="254" height="26" rx="6" fill="#334687" />
    <text x="284" y="23" font-size="11.5" font-weight="700" fill="#FFFFFF">Event (단일 · 대형 묶음 사건)</text>
    <text x="284" y="48" font-size="10.5" fill="#1E293B">· parentEventId · Phase 시기 묶음</text>
    <text x="284" y="67" font-size="10.5" fill="#1E293B">· EventRelation 앞선 원인 ↔ 결과</text>
    <text x="284" y="86" font-size="10.5" fill="#1E293B">· EventSide · 참전 군부대(MilitaryUnit)</text>

    <line x1="526" y1="58" x2="562" y2="58" stroke="#64748B" stroke-width="1.5" marker-end="url(#csErdArr)" />

    <rect x="566" y="6" width="224" height="104" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="566" y="6" width="224" height="26" rx="6" fill="#1E293B" />
    <text x="578" y="23" font-size="11.3" font-weight="700" fill="#FFFFFF">Person (인물 · 가계 · 인간관계)</text>
    <text x="578" y="48" font-size="10.3" fill="#334155">· ParentChild · Spouse (혈연·입양·혼인)</text>
    <text x="578" y="67" font-size="10.3" fill="#334155">· HumanRelation (친밀·신뢰·권력·시기)</text>
    <text x="578" y="86" font-size="10.3" fill="#334155">· SovereignReign · 생애 연보·이동 경로</text>

    <line x1="790" y1="58" x2="826" y2="58" stroke="#64748B" stroke-width="1.5" marker-end="url(#csErdArr)" />

    <rect x="830" y="6" width="208" height="104" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="830" y="6" width="208" height="26" rx="6" fill="#1E293B" />
    <text x="839" y="23" font-size="10.9" font-weight="700" fill="#FFFFFF">Org · Company · Military · Party</text>
    <text x="840" y="48" font-size="10.3" fill="#334155">· 기업·일반 조직 vs 군부대·무기 분리</text>
    <text x="840" y="67" font-size="10.3" fill="#334155">· 정당 공식명 이력 vs 합당·분당 계보</text>
    <text x="840" y="86" font-size="10.3" fill="#334155">· Treaty · Source (조약 조항·사료 근거)</text>
  </svg>
</div>
`;

const PAPYRUS_COUNTRY_ARCH_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>국가 통합 아카이브(CountryDetail) 도메인 구성 — 현대 국가와 과거 국가를 아우르는 4개 영역</strong>
    <span>Layout Route 고정 탭바 · 현대/과거국가 O(1) 통합 인덱스 · 역방향 연결 조회 상한(60건)</span>
  </div>
  <svg viewBox="0 0 1040 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="파피루스 국가 통합 아카이브 4개 도메인 구조도">
    <rect x="2" y="6" width="250" height="136" rx="6" fill="#EEF2FF" stroke="#334687" stroke-width="1.5" />
    <rect x="2" y="6" width="250" height="26" rx="6" fill="#334687" />
    <text x="14" y="23" font-size="11.2" font-weight="700" fill="#FFFFFF">1. 통치 · 행정 · 정치 세력</text>
    <text x="14" y="49" font-size="10.3" fill="#1E293B">· 정부·행정: 역대 수반 타임라인</text>
    <text x="14" y="68" font-size="10.3" fill="#1E293B">· 내각 각료 구성 · 중앙부처 조직 트리</text>
    <text x="14" y="87" font-size="10.3" fill="#1E293B">· 관직·직책 정본과 임기 이력 연결</text>
    <text x="14" y="106" font-size="10.3" fill="#1E293B">· 정당·선거: 이념 스펙트럼 · 의석 · 계보</text>
    <text x="14" y="126" font-size="9.6" font-weight="700" fill="#334687">개명(Alias) vs 합당·분당(Transition) 분리</text>

    <rect x="264" y="6" width="250" height="136" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="264" y="6" width="250" height="26" rx="6" fill="#1E293B" />
    <text x="276" y="23" font-size="11.2" font-weight="700" fill="#FFFFFF">2. 과거국가 계보 · 사건 · 인물</text>
    <text x="276" y="49" font-size="10.3" fill="#334155">· 현대 영토 위 과거국가 계승 타임라인</text>
    <text x="276" y="68" font-size="10.3" fill="#334155">· 건국·독립·정권교체·종주/번속 관계</text>
    <text x="276" y="87" font-size="10.3" fill="#334155">· 해당 국가 참여 사건 연표 · 역할 필터</text>
    <text x="276" y="106" font-size="10.3" fill="#334155">· 소속 인물 · 가문 · 직책 재임자 조회</text>
    <text x="276" y="126" font-size="9.6" font-weight="700" fill="#334155">역방향 참조 병렬 조회 + 60건 상한 분리</text>

    <rect x="526" y="6" width="254" height="136" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="526" y="6" width="254" height="26" rx="6" fill="#1E293B" />
    <text x="538" y="23" font-size="11.2" font-weight="700" fill="#FFFFFF">3. 영토 변천 · 지리 · 군사 · 조약</text>
    <text x="538" y="49" font-size="10.3" fill="#334155">· 영토 변천: 얻고 잃은 지역·면적·근거 조약</text>
    <text x="538" y="68" font-size="10.3" fill="#334155">· 지리·행정구역 · 인프라 · 자연지형 · 자원</text>
    <text x="538" y="87" font-size="10.3" fill="#334155">· 군사: 참전 전쟁사 · 개전 원장 · 정규 부대</text>
    <text x="538" y="106" font-size="10.3" fill="#334155">· 조약·협정: 체결 당사국 · 세부 조항 원문</text>
    <text x="538" y="126" font-size="9.6" font-weight="700" fill="#334155">사건 상세(영토·개전·부대)와 양방향 귀속</text>

    <rect x="792" y="6" width="246" height="136" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="792" y="6" width="246" height="26" rx="6" fill="#1E293B" />
    <text x="804" y="23" font-size="11.2" font-weight="700" fill="#FFFFFF">4. 경제 · 교역 · 기업 · 민족</text>
    <text x="804" y="49" font-size="10.3" fill="#334155">· 경제·개발·인구 지표 및 국채 금리 추이</text>
    <text x="804" y="68" font-size="10.3" fill="#334155">· 교역: 시대·상대국별 주요 수출입 구조</text>
    <text x="804" y="87" font-size="10.3" fill="#334155">· 기업: 주요 산업·기업과 기술 사건 연결</text>
    <text x="804" y="106" font-size="10.3" fill="#334155">· 민족 구성 및 시대별 인구·이주 맥락</text>
    <text x="804" y="126" font-size="9.6" font-weight="700" fill="#334155">과거국가 진입 시 현대 전용 탭 URL 정리</text>
  </svg>
</div>
`;

const PAPYRUS_PERSON_REL_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>인물(Person) 입체 연결 구조 — 혈연·입양 가계도 + 4축·시기별 인간관계 조정 + 생애 이동·동시대 비교</strong>
    <span>단일 MySQL 세대 단위 IN 조회 · 친밀도/신뢰도/권력/격식(-2~+2) 및 시기 변화(RelationshipPhase) · 미등록 상대 중첩 등록</span>
  </div>
  <svg viewBox="0 0 1040 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="파피루스 인물 가계도 및 인간관계 다축 조정 구조도">
    <rect x="2" y="6" width="336" height="136" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="2" y="6" width="336" height="26" rx="6" fill="#1E293B" />
    <text x="14" y="23" font-size="11.2" font-weight="700" fill="#FFFFFF">1. 혈연 · 혼인 · 입양 가계도와 호칭·촌수</text>
    <text x="14" y="49" font-size="10.3" fill="#334155">· 다중 배우자·재혼 자녀 묶음 너비 직접 계산(geometry.ts)</text>
    <text x="14" y="68" font-size="10.3" fill="#334155">· 부부 공동 vs 한쪽 부모 분기선 · 양자 입양 점선 구분</text>
    <text x="14" y="87" font-size="10.3" fill="#334155">· 친족 혼인·입양 중복 조상 순환 차단 및 양쪽 위치 강조</text>
    <text x="14" y="106" font-size="10.3" fill="#334155">· 직계·방계·인척·입양 복합 촌수(‘손자 · 양손자 · 2촌’)</text>
    <text x="14" y="126" font-size="9.6" font-weight="700" fill="#334155">세대 단위 WHERE person_id IN (...) 최대 6회 조회</text>

    <rect x="352" y="6" width="352" height="136" rx="6" fill="#EEF2FF" stroke="#334687" stroke-width="1.5" />
    <rect x="352" y="6" width="352" height="26" rx="6" fill="#334687" />
    <text x="364" y="23" font-size="11.2" font-weight="700" fill="#FFFFFF">2. 혈연 밖 인간관계 4축(-2~+2) · 시기별 변화 조정</text>
    <text x="364" y="49" font-size="10.3" fill="#1E293B">· 스승–제자 사승 계보(MENTOR) vs 일반(맹우·후원·라이벌·정적)</text>
    <text x="364" y="68" font-size="10.3" fill="#1E293B">· 친밀도 · 신뢰도 · 권력 우위 · 격식 4개 축(-2 ~ +2) 분리 조정</text>
    <text x="364" y="87" font-size="10.3" fill="#1E293B">· 쌍방 합의 대칭(MUTUAL) vs 한쪽 시점(SUBJECT/OTHER) 분리</text>
    <text x="364" y="106" font-size="10.3" fill="#1E293B">· 동지→정적 변화 스냅샷(RelationshipPhase) + 계기 사건 연결</text>
    <text x="364" y="126" font-size="9.6" font-weight="700" fill="#334687">AI 후보 점(-2~+2) 즉시 조정 &amp; 미등록 상대 중첩 모달 생성 연결</text>

    <rect x="718" y="6" width="320" height="136" rx="6" fill="#FFFFFF" stroke="#334155" stroke-width="1.4" />
    <rect x="718" y="6" width="320" height="26" rx="6" fill="#1E293B" />
    <text x="730" y="23" font-size="11.2" font-weight="700" fill="#FFFFFF">3. 생애 공간 궤적 · 계승 · 동시대 비교</text>
    <text x="730" y="49" font-size="10.3" fill="#334155">· 출생지~활동지~사망지 시간순 생애 이동 궤적 지도</text>
    <text x="730" y="68" font-size="10.3" fill="#334155">· 재임·재위 전임/후임 계승 상자 · 같은 내각 동료 연결</text>
    <text x="730" y="87" font-size="10.3" fill="#334155">· 생존·재임이 겹치는 동시대 인물·각국 정상 비교 띠</text>
    <text x="730" y="106" font-size="10.3" fill="#334155">· 다중 인물 생몰·재임 교차 비교 뷰 &amp; 본문 엔티티 툴팁</text>
    <text x="730" y="126" font-size="9.6" font-weight="700" fill="#334155">국가·사건·정당·기업·가문 화면과 양방향 즉시 이동</text>
  </svg>
</div>
`;

const BODUMCARE_ARCH_SVG = `
<div class="cs-svg-box">
  <div class="cs-svg-head">
    <strong>보듬케어 웹·모바일 멀티 앱 · 사내 Verdaccio 격리 · K8s 무중단 배포 구조</strong>
    <span>Nx 모노레포 · NestJS(api·biz-api) + Next.js/React/RN · 사내 Verdaccio(외주 코드 보호) · 물리 MariaDB 3종 · Jenkins/K8s</span>
  </div>
  <svg viewBox="0 0 1040 220" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="보듬케어 멀티 앱 및 K8s 아키텍처 구조도">
    <defs>
      <marker id="csArchArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#334687" />
      </marker>
    </defs>
    <!-- Nx Monorepo Workspace -->
    <rect x="4" y="6" width="808" height="208" rx="8" fill="#FFFFFF" stroke="#334687" stroke-width="1.5" />
    <text x="18" y="27" font-size="11.5" font-weight="700" fill="#334687">Nx 20 단일 모노레포 워크스페이스 (멀티 앱 통합 · 사내 Verdaccio 기반 외주 코드 비공개 SDK/린트 배포)</text>

    <!-- Clients -->
    <rect x="18" y="40" width="232" height="124" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="28" y="58" font-size="10.5" font-weight="700" fill="#0F172A">클라이언트 앱 &amp; Verdaccio SDK</text>
    <text x="28" y="76" font-size="9.7" fill="#334155">· staff (센터 ERP 웹 · 현장 RN 앱)</text>
    <text x="28" y="93" font-size="9.7" fill="#334155">· protector (보호자 소통 앱 · 웹)</text>
    <text x="28" y="110" font-size="9.7" fill="#334155">· website (Next.js 알림톡·벡터 PDF)</text>
    <text x="28" y="127" font-size="9.7" fill="#334155">· partner / bas (세무·회계 웹)</text>
    <text x="28" y="148" font-size="9.4" font-weight="700" fill="#334687">@bodumcare/api-sdk (외주 readonly 배포)</text>

    <line x1="252" y1="102" x2="274" y2="102" stroke="#334687" stroke-width="1.7" marker-end="url(#csArchArr)" />

    <!-- Backend -->
    <rect x="278" y="40" width="286" height="124" rx="6" fill="#EEF2FF" stroke="#A5B4FC" />
    <text x="288" y="58" font-size="10.5" font-weight="700" fill="#334687">백엔드 &amp; 인증·연동 계층 (TypeScript · NestJS)</text>
    <text x="288" y="77" font-size="9.9" font-weight="700" fill="#0F172A">NestJS API 서버 (api · biz-api / HPA 2~6 파드)</text>
    <text x="288" y="94" font-size="9.4" fill="#334155">· 현장 송영·전자동의서 · 공단 4종 동기화 · W4C · 바로빌</text>
    <text x="288" y="110" font-size="9.4" fill="#334155">· 4개 앱 독립 JWT · Reflector 메뉴 가드 · 스냅샷 검증</text>
    <text x="288" y="129" font-size="9.7" font-weight="700" fill="#0F172A">이종 물리 DB(스마트 키오스크·재활) 어르신 계정 매핑</text>
    <text x="288" y="147" font-size="9.2" fill="#64748B">기존 PHP API와 /api/v2 경로 분기 공존으로 중단 없이 단계 대체</text>

    <line x1="566" y1="102" x2="588" y2="102" stroke="#334687" stroke-width="1.7" marker-end="url(#csArchArr)" />

    <!-- Physical DBs -->
    <rect x="592" y="40" width="206" height="124" rx="6" fill="#F8FAFC" stroke="#CBD5E1" />
    <text x="602" y="58" font-size="10.5" font-weight="700" fill="#0F172A">물리 MariaDB 분리 &amp; 스키마 관리</text>
    <text x="602" y="76" font-size="9.6" fill="#334155">1. 운영·공단 청구·회계 메인 DB</text>
    <text x="602" y="93" font-size="9.6" fill="#334155">2. 감사로그 전용 DB (90일 파기)</text>
    <text x="602" y="110" font-size="9.6" fill="#334155">3. 인지·보행 재활 서비스 DB</text>
    <text x="602" y="131" font-size="9.5" font-weight="700" fill="#334687">Prisma · Kysely 타입 쿼리</text>
    <text x="602" y="147" font-size="9.1" fill="#64748B">선행 마이그레이션 Job + 루틴 시딩/Diff</text>

    <!-- Bottom Dev/Test Bar -->
    <rect x="18" y="172" width="780" height="30" rx="5" fill="#F1F5F9" stroke="#CBD5E1" />
    <text x="30" y="191" font-size="9.7" font-weight="700" fill="#0F172A">원클릭 로컬·DB 관리 GUI(hosts·3개 물리 DB·프로시저 자동 시딩) &amp; 보안 — AES-256-GCM 주민번호 암호화 · iron-session BFF · ULID 알림톡</text>

    <line x1="814" y1="110" x2="840" y2="110" stroke="#334687" stroke-width="2" marker-end="url(#csArchArr)" />

    <!-- CI/CD & K8s -->
    <rect x="844" y="6" width="192" height="208" rx="8" fill="#F8FAFC" stroke="#334687" stroke-width="1.5" />
    <text x="856" y="27" font-size="11" font-weight="700" fill="#334687">Jenkins &amp; Kubernetes</text>
    <text x="856" y="45" font-size="12" font-weight="700" fill="#0F172A">무중단 자동 배포</text>
    <text x="856" y="70" font-size="9.8" fill="#334155">1. 동적 빌드 파드 생성</text>
    <text x="856" y="92" font-size="9.8" fill="#334155">2. Nx affected &amp; 청구 통합 테스트</text>
    <text x="856" y="114" font-size="9.8" fill="#334155">3. BuildKit --secret 주입</text>
    <text x="856" y="136" font-size="9.8" fill="#334155">4. 선행 DB Migrate Job</text>
    <text x="856" y="158" font-size="9.8" fill="#334155">5. maxUnavailable:0 롤링 배포</text>
    <text x="856" y="180" font-size="9.8" fill="#334155">6. 독립 CronJob 배치 분리</text>
    <text x="856" y="200" font-size="9.8" font-weight="700" fill="#334687">→ 주간 점검 없는 배포</text>
  </svg>
</div>
`;

const CASE_STUDIES = {
  papyrus: {
    kicker: "자체 서비스 개발 · 1인 기획 · 데이터 모델링 · 풀스택 구축 및 예비창업패키지 발표 심사 (2025.12 ~ 진행 중)",
    title: "Papyrus — 사건·국가·인물·조직을 시간과 관계로 엮은 아카이브",
    summary:
      "문서 단위 줄글로 흩어진 역사 사건과 국제 정세·산업 이슈를 국가(통치·내각·정당·영토 변천·과거국가 계보·지리·조약·경제), 사건(참여국 역할·당시 정상 비교·개전 원장·전력 비교·인과 흐름), 인물(가계도·촌수·인간관계 다축 조정·생애 이동 지도·동시대 비교), 조직(정당·기업·군부대·무기) 관계로 연결한 아카이브입니다. 제출용 7p PDF에 다 싣지 못한 국가·사건·인물 인간관계 설계까지 함께 정리했습니다.",
    links: [],
    tabs: [
      {
        id: "country-globe",
        badge: "01",
        label: "연도별 정세 지도·동시 통치 비교",
        title: "연도를 고르면 당시 각국 원수·전쟁·동맹과 동시 통치 비교표를 한 화면에 펼치는 지도·지구본",
        meta: "Spring Boot · JPA (Polity · HistoricalCountry · SovereignReign) · chrono-globe.lib.ts",
        html: `
          <p class="cs-lead">
            상단 연도 슬라이더에서 원하는 해를 고르면 국가별 문서를 따로 찾아다닐 필요 없이 당시 존재했던 나라들의 원수·정부수반, 국가 간 전쟁(적색)·동맹(청색) 관계선, 발생 사건이 지도·3D 지구본에 펼쳐지고 하단에는 <strong>그해 각국의 동시 통치·교전·동맹 비교표</strong>가 함께 열리는 진입 화면입니다.
          </p>

          ${PAPYRUS_ERD_SVG}

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <div class="cs-video-wrap">
                <video autoplay loop muted playsinline preload="metadata" poster="/shots/papyrus-globe.webp">
                  <source src="/shots/papyrus-globe-loop.webm" type="video/webm" />
                  <source src="/shots/papyrus-globe-loop.mp4" type="video/mp4" />
                </video>
              </div>
              <figcaption><strong>시대별 3D 지구본 (실제 동작)</strong> — 선택한 연도 구간에 맞춰 국가별 사건 기둥과 지역 간 연결선이 입체로 표시됩니다.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-reign-compare.webp">
                <img src="/shots/papyrus-reign-compare.webp" alt="1918년 수장 지도 및 하단 16개국 동시 통치·교전·동맹 비교표 화면" loading="lazy" />
              </a>
              <figcaption><strong>수장 지도와 동시 통치 비교표 (클릭 시 확대)</strong> — 군주·국가원수·정부수반 필터와 함께, 선택한 해 각국의 칭호·재위 연차·교전(적색)·동맹(청색) 상대를 한 표에서 대조합니다.</figcaption>
            </figure>
          </div>

          <h4 class="cs-h4">1. 구현하며 겪은 고민 — 왜 단일 국가 코드로 저장할 수 없었나</h4>
          <ul class="cs-list">
            <li><strong>존속 기간(시작~종료 연도)을 가진 국가 분리</strong>: 처음엔 나라를 고정 국가 코드 하나로 묶으려 했으나, 1950년 기사의 ‘러시아’는 소련이고 2024년의 ‘러시아’는 러시아 연방처럼 시대마다 실체가 달랐습니다. 나라를 존속 기간이 있는 엔티티로 분리해 선택한 연도에 실제 존재했던 국가와 재임 정상만 지도와 비교표에 올라오게 했습니다.</li>
            <li><strong>국가 교체와 체제·정권 교체 구분</strong>: 나라 자체가 바뀐 교체와 같은 국가 안의 헌정·정권 교체를 구분해 저장해, 연표에서 ‘제몇 대 정상·원수’를 이어 셀지 새로 시작할지 기준을 맞췄습니다.</li>
            <li><strong>영토가 이동한 나라의 연속성 유지</strong>: 중화민국처럼 관할 영토가 대륙(1912~1949)과 대만(1945~)으로 달라진 경우 두 행으로 쪼개면 헌법과 총통 대수가 끊기므로, 국가 본체는 하나로 두고 <strong>‘현대 영토 연결 테이블’ 쪽에 기간</strong>을 달아 해결했습니다.</li>
          </ul>

          <h4 class="cs-h4">2. 지도에 사건을 찍으며 겪은 좌표 보완과 ‘수도 한 점 겹침’ 해결</h4>
          <ul class="cs-list">
            <li><strong>미입력 사건 좌표 보완</strong>: 오프라인 벡터 지형(<code>world-atlas</code>) 지구본에 사건을 올릴 때, 아직 세부 도시 위경도를 넣지 못한 사건이 화면에서 빠지지 않도록 <code>당시 역사국가 수도 → 현대국가 중심 → 소속 상위 사건 좌표</code> 순으로 찾아가게 했습니다.</li>
            <li><strong>수도 한 점에 마커가 포개지는 문제</strong>: 국가 수도로 좌표를 메우자 이번엔 파리·베를린·서울 한 점에 사건 기둥 수십 개가 완전히 포개져 하나처럼 보이고 클릭도 할 수 없었습니다.</li>
            <li><strong>난수 대신 고정 각도(<code>137.5°</code>) 나선 배치</strong>: <code>Math.random</code>으로 흩뿌리면 새로고침할 때마다 사건 위치가 달라져 혼란스럽습니다. 같은 좌표에 모인 순서대로 일정한 각도(<code>137.5°</code>)의 나선 간격을 주어 새로고침해도 항상 같은 자리를 유지하며 겹침을 풀었습니다.</li>
          </ul>

          <pre class="cs-code"><code>// chrono-globe.lib.ts — 좌표 보완 후 같은 수도에 몰린 사건 기둥을 고정 각도 나선으로 분산
const baseCoord = exactCityCoord(ev) ?? historicalCapitalCoord(ev) ?? modernCountryCoord(ev) ?? parentCoord(ev);
const clusterIdx = sameLocationCounter.get(coordKey) ?? 0; // 동일 좌표 내 n번째 사건
const angle = clusterIdx * GOLDEN_ANGLE_RAD;               // 137.508° — 새로고침해도 항상 같은 자리 유지
const radius = clusterIdx === 0 ? 0 : BASE_SPREAD_DEG * Math.sqrt(clusterIdx);
return { lat: baseCoord.lat + Math.sin(angle) * radius, lng: baseCoord.lng + Math.cos(angle) * radius };</code></pre>
        `,
      },
      {
        id: "country-archive",
        badge: "02 · 웹 상세",
        label: "국가 통합 아카이브 (통치·영토·조약)",
        title: "통치·내각·정당·과거국가 계보·영토 변천·지리·조약·경제를 하나로 엮은 국가 아카이브 설계",
        meta: "CountryDetailShell · cabinets · political-parties · territory-changes · EntityGraphService.java",
        html: `
          <p class="cs-lead">
            제출용 7p PDF에는 지면 한계로 다 싣지 못했던 <strong>국가(<code>Country</code>) 본체 화면과 데이터 설계</strong>입니다. 국가 하나를 열면 단순 개요 글이 아니라 <strong>정부·행정(역대 수반 타임라인 · 내각 각료 구성 · 중앙부처 조직도), 정당·선거, 과거국가 계보(건국·독립·정권교체·종주/번속), 영토 변천, 지리·행정구역(인프라·자연지형·자원 매장지 지도), 군사·전쟁사, 조약·협정, 경제·국채 통계·교역·기업·민족</strong>까지 13개 하위 탭이 외래키로 맞물려 이어집니다.
          </p>

          ${PAPYRUS_COUNTRY_ARCH_SVG}

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <a href="/shots/papyrus-government-era.webp">
                <img src="/shots/papyrus-government-era.webp" alt="21세기 트럼프 2기 행정부부터 20세기 내각까지 이어지는 정부·행정·부처 카탈로그 화면" loading="lazy" />
              </a>
              <figcaption><strong>정부 · 내각 · 중앙부처 카탈로그 (클릭 시 확대)</strong> — 현대 행정부(트럼프 2기 행정부·각료 18명 등)부터 과거 내각까지 재임 기간 비례 막대, 여당, 각료 구성, 귀속 사건이 한 줄로 연결됩니다.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-party-detail.webp">
                <img src="/shots/papyrus-party-detail.webp" alt="정당 정치 스펙트럼 및 존속기간·선거·내각·계보 연결 화면" loading="lazy" />
              </a>
              <figcaption><strong>정당 · 정치 세력 도메인 (클릭 시 확대)</strong> — 이념 스펙트럼과 존속 기간 막대, 참여 선거·내각·관련 사건·합당/분당 계보를 분리해 추적합니다.</figcaption>
            </figure>
          </div>

          <h4 class="cs-h4">1. 현대 국가와 과거 국가를 한 셸에서 다루며 푼 라우팅·깜빡임 문제</h4>
          <ul class="cs-list">
            <li><strong>현대·과거국가 <code>O(1)</code> 통합 인덱스와 전용 탭 URL 자동 정리</strong>: 현대 국가와 과거 역사국가가 같은 상세 구조(<code>CountryDetail</code>)를 쓰되, 과거 국가에는 현대 전용 탭(<code>대시보드·경제통계·과거국가 목록</code> 등)이 없습니다. 두 국가 목록을 <code>Map</code> 기반 통합 인덱스로 묶고, 과거 국가 URL에 현대 전용 탭 경로로 들어오면 빈 화면 대신 기본 개요로 자동 정리하되 양쪽 모두에 있는 <code>조약</code> 탭 딥링크는 튕기지 않도록 분기했습니다.</li>
            <li><strong>13개 하위 탭 전환 시 상단 탭바까지 다시 그려지던 깜빡임 제거</strong>: 초기에 URL 경로(<code>location.pathname</code>)를 키로 페이지 전체에 전환 효과를 걸었더니, 같은 국가 안에서 <code>대시보드 ↔ 행정구역 ↔ 내각</code> 탭만 옮겨도 우측 화면 전체가 언마운트·재마운트되며 상단 탭바가 잠깐 사라졌다 다시 그려졌습니다. 좌측 국가 사이드바와 상단 탭바는 React Router <strong><code>Layout Route</code></strong> 바깥에 고정해 데이터와 모달 상태를 유지하고, 아래 탭 본문만 교체하도록 고쳐 깜빡임을 없앴습니다.</li>
          </ul>

          <h4 class="cs-h4">2. 코드를 짜기 전 거쳤던 도메인 설계 과정과 역방향 조회 상한(<code>60건</code>)</h4>
          <ul class="cs-list">
            <li><strong>데이터 성질 분류와 기존 토대 재사용 먼저 점검 (<code>political-party-model-review.md</code>)</strong>: 새 도메인을 추가할 때 화면 하나만 보고 컬럼부터 늘리지 않고, 값이 시간에 따라 바뀌는지·여러 개이고 출처마다 숫자가 갈리는지·다른 주체와 외래키로 연결되는지부터 나눴습니다. 새로 테이블을 만들기 전에 이미 있던 근거(<code>evidence</code>)·조직(<code>Organization</code>)·군부대(<code>MilitaryUnit</code>) 모델을 어떻게 재사용할지 먼저 정해 중복 설계를 막았습니다.</li>
            <li><strong>단순 컬럼·JSON 추가의 한계 검토 및 개명·합당 분리</strong>: 위키 인포박스 1:1 컬럼 추가, JSON(<code>extra</code>) 문자열 저장, 불필요한 일반 조직 1:1 연결 테이블 방식은 이력 조회와 검색에서 한계가 뚜렷해 설계 검토 단계에서 먼저 제외했습니다. 법적 동일성이 유지된 당명 변경은 같은 정당의 기간별 공식명(<code>Alias: OFFICIAL</code>)으로, 합당·분당·재창당은 새 정당 행과 계보(<code>Transition</code>) 연결로 나눴고 목록용 대표값은 같은 트랜잭션에서 캐시로 갱신되게 설계했습니다.</li>
            <li><strong>국가 소속 인물·사건 역방향 조회 상한(<code>REVERSE_LIMIT = 60</code>)과 전역 빠른 탐색</strong>: 주요 국가 상세에서는 그 나라에 속한 사건·인물·기업·부대·조약 등 역방향 참조가 수백~수천 건씩 달렸습니다. 한 번에 다 읽지 않고 조회 전용 병렬 쿼리(<code>CompletableFuture</code>)로 <strong>기본 60건 상한</strong>과 전체 건수(<code>totals</code>) 쿼리를 분리해 응답 지연을 막았고, 어느 화면에 있든 통합 빠른 검색(<code>Cmd+K</code>)으로 국가·사건·인물·정당·기업·조약을 바로 찾아 건너뛸 수 있게 연결했습니다.</li>
          </ul>

          <pre class="cs-code"><code>// EntityGraphService.java — 국가 상세의 다중 도메인 역방향 연결을 병렬 조회하되 기본 상한(60건)과 전체 건수 분리
public static final int ENTITY_GRAPH_REVERSE_LIMIT = 60;

ProjectionContext ctx = new ProjectionContext(accountId, ENTITY_GRAPH_REVERSE_LIMIT);
List&lt;ProjectionResult&gt; settled = runProjectionsInParallel(kind, id, ctx);
return new EntityConnections(subject, mergeEdges(dropRedundant(settled)), extractTotals(settled));</code></pre>
        `,
      },
      {
        id: "event-domain",
        badge: "03 · 웹 상세",
        label: "사건 상세 (참여 역할·정상·전력·영토)",
        title: "참여국 역할·당시 각국 수장 비교·개전 원장·전력 나비 그래프·영토 이전까지 구조화한 사건 도메인",
        meta: "event-detail.page.tsx · contemporary-heads.lib.ts · detail-war-declaration · detail-territory",
        html: `
          <p class="cs-lead">
            과거 전쟁·외교 조약부터 현대 국제 분쟁·정상회담·반도체/금리 이슈까지 모든 사건을 긴 줄글 하나에 뭉뚱그리지 않고, <strong>상위 큰 사건 속 현재 위치(흐름 띠), 당사국별 역할과 그 시점 각국 정상 비교, 개전·선전포고 원장, 양측 병력·손실률 비교 그래프, 영토 이전 기록</strong>으로 쪼개어 한눈에 비교할 수 있게 만든 사건 상세 도메인입니다.
          </p>

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <a href="/shots/papyrus-event-actors.webp">
                <img src="/shots/papyrus-event-actors.webp" alt="2025 이란-이스라엘 12일 전쟁 사건 상세 참여국 역할 및 당시 수장 비교 화면" loading="lazy" />
              </a>
              <figcaption><strong>참여국 역할 분리와 당시 수장 비교 (클릭 시 확대)</strong> — 당사국을 <code>주도 · 중재 · 관찰 · 피해</code> 역할과 국가별 소속 인물로 묶고 우측에서 <code>참여국 5곳의 당시 수장 비교</code>를 바로 엽니다.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-event-wardecl.webp">
                <img src="/shots/papyrus-event-wardecl.webp" alt="제2차 세계대전 동부전선 상위 흐름 띠 및 개전·참전 원장 화면" loading="lazy" />
              </a>
              <figcaption><strong>상위 흐름 띠와 개전·참전 원장 (클릭 시 확대)</strong> — 상단에 <code>연대기 11건 중 5번째(앞·뒤 전투)</code> 위치를 표시하고, 하단에 <code>무선전 기습 · 공식 선전포고 · 동맹 의무 참전</code>을 구분해 국가 전쟁사와 양방향 연결합니다.</figcaption>
            </figure>
          </div>

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <a href="/shots/papyrus-evidence.webp">
                <img src="/shots/papyrus-evidence.webp" alt="양측 진영 동원 병력 및 손실률 나비형 비교 막대 그래프 화면" loading="lazy" />
              </a>
              <figcaption><strong>양측 진영 전력·손실률 나비형 비교 그래프 (클릭 시 확대)</strong> — 동원 병력(<code>2.2배</code>)·손실률(<code>4.2배</code>) 우세 배수를 자동 계산하고, 사료의 추정 하한선(흐림 막대)과 한쪽만 기록된 수치를 구분해 그립니다.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-events-modern.webp">
                <img src="/shots/papyrus-events-modern.webp" alt="21세기 현대 외교·경제·반도체 사건 목록 및 월별 위치 막대 화면" loading="lazy" />
              </a>
              <figcaption><strong>현대 외교·경제·기술 사건 연표 목록 (클릭 시 확대)</strong> — 쿼드 정상회의·반도체 팹 공개·국채 금리 이슈 등 현대 사건까지 동일한 기간 막대·참여국·인과 구조로 탐색합니다.</figcaption>
            </figure>
          </div>

          <h4 class="cs-h4">실제 데이터를 넣고 화면을 실측하며 고친 4가지 설계 포인트</h4>
          <ul class="cs-list">
            <li><strong>1. 개별 사건에서 ‘큰 흐름의 어디쯤인지’ 안 보이던 문제와 목록 역순 버그 해결</strong>: 단일 전투 화면에 들어가면 상위 전쟁의 몇 번째 지점이고 앞뒤로 어떤 전투가 있었는지 연관 탭까지 내려가야 했고, 전체 목록 기본값을 최신순으로 두자 묶음 사건을 펼쳤을 때 세부 전개까지 거꾸로 읽혔습니다. 상세 머리에 형제 사건 중 현재 위치와 앞·뒤 이동을 보여주는 <strong>상위 흐름 띠</strong>를 올리고, 루트 목록 정렬과 분리해 묶음 안 하위 전개는 항상 시간순(과거→최신)으로 읽히게 고쳤습니다.</li>
            <li><strong>2. 당사국 역할 세분화, ‘당시 각국 수장 동시 비교’, 개전 원장 양방향 귀속</strong>: 단순 참여국 목록만으로는 누가 선제 공격했고 누가 중재했는지 드러나지 않아 <code>주도·선포 / 대상·피해 / 중재·참관 / 일반 참여</code>로 역할을 나누고, 사건 시점과 각국 원수 재임 기간을 교차 조회해 <strong>참여국들의 당시 수장을 한 화면에서 비교</strong>하게 했습니다. 전쟁 사건의 개전·선전포고 원장은 각 당사국의 국가 상세 전쟁사에도 자동 귀속됩니다.</li>
            <li><strong>3. 양측 전력 나비형 그래프와 ‘조망 탭 수치 0건’ 집계 누락 수정</strong>: ‘약 3,000~1만 명’ 같은 불확실한 범위·하한선 사료 수치를 좌우 대칭 막대와 배수 요약으로 시각화했습니다. 운영 중 상세 탭에는 수치가 17건 있는데 상위 묶음 조망 탭에서는 <code>수치 0</code>으로 뜨던 모순을 발견해 확인해 보니, 조망 API가 <code>사건 직접 귀속</code> 관측값만 읽고 실제 수치가 달린 <code>진영·참여국 귀속</code> 관측값을 빠뜨리고 있어 하위 진영·참여국 수치까지 함께 집계하도록 바로잡았습니다.</li>
            <li><strong>4. 줄글 메모에 흩어지던 영토 할양·분할과 조약·기업·사료 근거 연결</strong>: 폴란드 분할이나 강화 조약 사건을 넣다 보니 기존 <code>건국·멸망</code> 칸으로는 나라가 소멸하지 않은 영토 할양을 담을 수 없어 참여국 메모에 자유 글로 적히고 있었습니다. <strong>‘내준 나라 → 받은 나라 · 지역명 · 방식(분할/할양/병합/매입/반환) · 면적·인구 · 근거 조약’</strong>을 <code>event_territory_transfer</code> 테이블로 분리해 국가 상세의 <code>영토 변천 · 조약</code> 탭과 양방향으로 묶었고, 현대 반도체·금융 이슈의 참여 <strong>기업(<code>Company</code>)</strong>, 전쟁 참전 <strong>군부대·무기 체계</strong>, 각 수치의 <strong>1차 사료·출처 근거(<code>Source · Evidence</code>)</strong>까지 사건과 직접 외래키로 맞물리게 확장했습니다.</li>
          </ul>
        `,
      },
      {
        id: "mindmap",
        badge: "04",
        label: "대형 사건 전개와 2D·3D 인과도",
        title: "수백 개 세부 사건이 얽힌 대형 이슈의 목록 압축, JPA 묶음 조회, 그리고 2D·3D 인과 관계도",
        meta: "EventQueryService (JPA Batch) · docs/event-relation-mindmap-review.md · mindmap-3d.lib.ts",
        html: `
          <p class="cs-lead">
            금융위기·AI 기술 경쟁·프랑스 혁명(하위 108건)처럼 긴 시간 수십~수백 개의 세부 사건이 맞물린 큰 이슈를 열었을 때, 하위 전개를 시간순으로 훑고 사건 사이의 원인→결과 연결선을 2D·3D 관계도로 추적하는 기능입니다. 실제 100개 넘는 하위 사건 데이터를 띄워 보며 드러난 가독성 문제와 쿼리 문제를 함께 고쳤습니다.
          </p>

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <a href="/shots/papyrus-french-rev.webp">
                <img src="/shots/papyrus-french-rev.webp" alt="프랑스 혁명 108개 하위 사건 묶음 압축 화면" loading="lazy" />
              </a>
              <figcaption><strong>하위 사건 묶음 압축 (클릭 시 확대)</strong> — 하위 40건 이상 대형 사건은 시기 묶음(국면)까지만 기본 펼침으로 줄이고 앞 행과 같은 연도·날짜는 생략해 한 화면 안에서 전체 흐름부터 파악할 수 있게 다듬었습니다.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-mindmap-3d.webp">
                <img src="/shots/papyrus-mindmap-3d.webp" alt="3층 입체 사건 인과 관계도" loading="lazy" />
              </a>
              <figcaption><strong>3층 입체 인과 관계도 (클릭 시 확대)</strong> — 바닥(하위 소속) · 공중 곡선(원인→결과) · 상단 위성(공통 인물·국가)으로 높이를 분리했습니다.</figcaption>
            </figure>
          </div>

          <h4 class="cs-h4">1. 세 단계에 걸친 화면 시행착오와 수정 기록</h4>
          <ul class="cs-list">
            <li><strong>1단계 · 길게 늘어지던 하위 목록 압축과 소속 트리 고정</strong>: 하위 100여 행이 전부 펼쳐져 스크롤이 길게 늘어지던 목록을 ‘시기 묶음(국면)’까지만 기본으로 열도록 바꾸고 연속된 같은 날짜 표기를 생략했습니다. 처음엔 인과 관계만으로 물리 배치(Force) 그래프를 띄워 봤으나, 아직 인과선이 없는 사건들이 작은 섬 여러 개로 흩어져 소속 맥락이 깨지길래 소속 계층 트리를 뼈대로 고정했습니다.</li>
            <li><strong>2단계 · 평면 마인드맵 축소 문제와 ‘연결만’ 모드</strong>: 100개 넘는 마디 전체를 한 캔버스에 맞추자 글자가 점처럼 작아지고 가지를 가로지르는 인과선이 중심을 관통했습니다. 인과선이 닿은 사건과 상위 경로만 남기는 <strong><code>‘연결만’</code> 모드</strong>를 기본으로 두고, 접힌 가지로 향하는 선은 상위 마디에 묶음 배지(<code>‘×3’</code>)로 표시해 누락을 막았습니다.</li>
            <li><strong>3단계 · 선 겹침을 줄인 3층 입체 분리</strong>: 평면 한 장에서는 소속 가지와 인과선이 겹치는 한계가 남아 <code>Three.js</code>로 높이를 <strong>① 바닥 원반(소속 계층) · ② 공중 곡선(원인→결과) · ③ 상단 위성(여러 사건에 걸친 인물·국가)</strong> 3층으로 나누고, 두 사건 사이 최단 연결 경로 추적을 구현했습니다.</li>
          </ul>

          <h4 class="cs-h4">2. 사건 상세 다중 컬렉션 조회 시 <code>N+1</code> 및 행 중복 방지</h4>
          <p class="cs-p">
            사건 상세 화면은 하위 사건(100+건)·참여국·인물·인과선·진영·관측 수치 등 여러 <code>@OneToMany</code> 컬렉션을 한꺼번에 읽습니다. 한 쿼리에서 다중 컬렉션을 <code>Fetch Join</code>하면 JPA <code>MultipleBagFetchException</code>과 카테시안 곱 행 폭발이 일어나기 때문에, 단건 연관은 <code>Fetch Join</code>으로 읽고 다중 컬렉션은 <code>default_batch_fetch_size</code> 기반 <code>IN</code> 묶음 조회와 읽기 전용 DTO 쿼리로 분리했습니다.
          </p>
        `,
      },
      {
        id: "spacetime",
        badge: "05 · 웹 상세",
        label: "지도·시간축 3D 전투 흐름도",
        title: "같은 지역을 왕복하는 전투들이 평면 지도에서 엉키는 문제를 높이(시간축)로 분리",
        meta: "space-time-cube.lib.ts · overview-spacetime-panel.tsx",
        html: `
          <p class="cs-lead">
            동부전선이나 한국전쟁처럼 같은 도시와 전선을 밀고 밀리며 여러 번 오가는 대형 사건은 2D 지도에 선을 그으면 화살표가 한 자리에 뒤엉켜 순서를 읽을 수 없고, 반대로 연표만 보면 지리적 방향감이 사라집니다. 이를 한 공간에서 동시에 읽히도록 만든 3D 시공간 조망 화면입니다.
          </p>

          <figure class="cs-fig">
            <div class="cs-video-wrap">
              <video autoplay loop muted playsinline preload="metadata" poster="/shots/papyrus-spacetime-cube.webp">
                <source src="/shots/papyrus-spacetime-loop.webm" type="video/webm" />
                <source src="/shots/papyrus-spacetime-loop.mp4" type="video/mp4" />
              </video>
            </div>
            <figcaption><strong>지도·시간축 3D 전투 흐름도 시점 전환</strong> — 상단 버튼만으로 하나의 3D 공간 안에서 <code>[입체 보기 (3D) → 위에서 보기 (지도) → 옆에서 보기 (연표)]</code>가 이어집니다.</figcaption>
          </figure>

          <h4 class="cs-h4">어디서 고민했고 어떻게 풀었나</h4>
          <ul class="cs-list">
            <li><strong>지도와 연표를 나란히 두는 방식의 한계</strong>: 처음에는 화면 왼쪽에 지도, 오른쪽에 연표를 띄웠으나 시선이 양쪽을 번갈아 오가야 해서 “어느 전선이 먼저 뚫렸고 그 여파로 옆 전선이 언제 밀렸는지”가 한눈에 이어지지 않았습니다.</li>
            <li><strong>바닥(위경도) + 수직 높이(시간) 정규화 큐브</strong>: 바닥 평면(<code>X = 경도, Z = -위도</code>)에 실제 발생 지역 지도를 깔고, 수직 높이(<code>Y = 시작~종료 시점</code>)로 사건을 쌓아 올렸습니다. 같은 도시에서 여러 번 벌어진 전투도 시간순으로 위로 올라가는 입체 궤적으로 선명하게 분리됩니다.</li>
            <li><strong>카메라 각도만으로 지도 ↔ 입체 ↔ 연표 전환</strong>: 별도 차트를 세 번 그리는 대신 하나의 3D 공간 안에서 카메라 위치와 투영만 전환해 <strong><code>[위에서 내려다보기 = 2D 지도] ↔ [대각선 = 3D 입체 궤적] ↔ [옆에서 보기 = 시간 연표]</code></strong>가 자연스럽게 전환되게 만들었습니다.</li>
            <li><strong>BC 연도와 장기 국면의 시간축 계산</strong>: 기원전(<code>BC</code>) 연도를 음수 소수 연도로 변환하고, 하루짜리 전투는 점(구체)으로, 여러 달 지속된 작전·국면은 시작 높이부터 종료 높이까지 이어지는 수직 지속 기둥(<code>posY ~ endPosY</code>)과 반투명 시대 층(<code>ElevationSlice</code>)으로 함께 표현했습니다.</li>
          </ul>

          <pre class="cs-code"><code>// space-time-cube.lib.ts — 위경도는 바닥 평면(X, Z)으로, BC 포함 날짜는 수직 시간 높이(Y)로 정규화
function phasePointToDecimalYear(era?: string | null, year?: number | null, month?: number | null, day?: number | null) {
  if (year == null) return null;
  const signedYear = era === 'BC' ? -Math.abs(year) : year;
  return signedYear + ((month ?? 1) - 1) / 12 + ((day ?? 1) - 1) / 365.25;
}
// 카메라 시점 프리셋: Top(지도 평면) ↔ Isometric(3D 시공간 궤적) ↔ Side(수직 연표)</code></pre>
        `,
      },
      {
        id: "genealogy",
        badge: "06 · 웹 상세",
        label: "인물 가계도·촌수와 인간관계 조정",
        title: "가족·혼인·입양 가계도와 호칭·촌수 계산부터, 다축(-2~+2)·시기별 인간관계 조정과 생애 궤적까지",
        meta: "PersonGenealogyService (JPA) · geometry.ts · kinship.ts · person-human-relationships.ts · person-life-trajectory-map.tsx",
        html: `
          <p class="cs-lead">
            역사나 현대 정치·기업 이슈의 이면을 읽으려면 인물 사이의 혈연·혼인 관계뿐 아니라 누가 누구의 스승·후원자였고 언제 동맹에서 정적으로 돌아섰는지까지 함께 봐야 합니다. 파피루스 인물 도메인은 <strong>다중 배우자·입양 가계도와 호칭·촌수 자동 계산</strong>에 더해, <strong>혈연 밖 인간관계의 4개 축(<code>친밀도·신뢰도·권력 우위·격식</code>)과 시기별 변화를 직접 조정</strong>하고 <strong>생애 이동 지도·동시대 인물 비교</strong>까지 한 화면에서 이어 보도록 설계했습니다.
          </p>

          ${PAPYRUS_PERSON_REL_SVG}

          <figure class="cs-fig">
            <a href="/shots/papyrus-genealogy-multi.webp">
              <img src="/shots/papyrus-genealogy-multi.webp" alt="다중 배우자 및 입양 가계도 화면" loading="lazy" />
            </a>
            <figcaption><strong>다중 배우자·입양 가계도 (클릭 시 확대)</strong> — 배우자별 자녀 분기선(♥), 입양 점선, 카드 하단 ‘아들 · 1촌’, ‘자부(며느리)’, ‘손자 · 양손자 · 2촌’이 자동 계산됩니다.</figcaption>
          </figure>

          <h4 class="cs-h4">1. 기성 트리 라이브러리를 걷어내고 직접 짠 세대 너비 합산과 중복 조상 처리 (<code>geometry.ts</code>)</h4>
          <ul class="cs-list">
            <li><strong>하위 세대 너비 사전 합산</strong>: 범용 트리 라이브러리는 <code>부모 1쌍 → 자녀</code>만 가정해 재혼·다중 배우자·양자 입양이 섞이자 분기선이 겹쳤습니다. 손자녀 세대가 차지할 가로 폭을 아래에서부터 재귀로 합산(<code>descendantSlotWidths</code>)해 배우자마다 자녀 묶음 자리를 따로 잡았고, SVG 분기선과 카드 배치가 같은 폭 배열을 참조해 중심축이 어긋나지 않습니다.</li>
            <li><strong>부모별 분기선과 중복 조상 순환 차단</strong>: 부부 공동 자녀와 한쪽 부모 자녀의 분기 시작점을 나누고 양자 입양은 점선으로 구분했습니다. 친척 혼인·입양으로 같은 조상이 두 경로에 중복 등장할 때는 <code>visited</code> 집합으로 무한 순환을 끊고 기본 접힘 처리 후 마우스를 올리면 양쪽 위치를 동시에 강조하게 풀었습니다.</li>
          </ul>

          <h4 class="cs-h4">2. 혈연·입양 촌수 동시 계산 (<code>kinship.ts</code>)과 단일 MySQL 세대 묶음 조회</h4>
          <ul class="cs-list">
            <li><strong>호칭·촌수 합성</strong>: 직계 → 방계(공통 조상까지의 세대 합으로 백부·고모·외삼촌 구분) → 인척(며느리·사위) → 입양 계보를 순서대로 구해 합쳐, 혈연 손자이면서 양자로 입양된 인물은 <strong><code>‘손자 · 양손자 · 2촌’</code></strong>처럼 두 관계를 나란히 보여줍니다.</li>
            <li><strong>그래프 DB 추가 대신 세대 단위 <code>IN</code> 조회</strong>: 연도 범위 필터와 다중 테이블 트랜잭션이 중심인 서비스 특성에 맞춰 별도 <code>Neo4j</code>를 두지 않고, <strong>세대 단위 <code>WHERE person_id IN (...)</code> 일괄 조회(최대 6회 고정 쿼리)</strong>로 <code>N+1</code> 없이 관계 행만 읽어 메모리 <code>BFS</code>로 탐색했습니다.</li>
          </ul>

          <h4 class="cs-h4">3. 혈연 밖 인간관계의 4축(<code>-2~+2</code>)·시기별 변화 조정과 미등록 상대 중첩 연결</h4>
          <ul class="cs-list">
            <li><strong>스승–제자 계보 분리와 4개 축(<code>친밀도·신뢰도·권력·격식</code>) 직접 조정</strong>: 가족이 아닌 인간관계를 <strong>스승–제자 사승 계보(<code>MENTOR</code>)</strong>와 <strong>일반 관계(<code>맹우·후원자·동료·친구·라이벌·정적</code> 다중 태그)</strong>로 나눴습니다. 단순 호감도 하나로는 정치·외교 관계를 표현하기 어려워 <code>친밀도 · 신뢰도 · 권력 우위 · 격식</code>을 각각 <code>-2 ~ +2</code> 5단계로 분리해 <em>“친밀도는 우호적이지만 신뢰하지 않는 동맹”</em>이나 <em>“후원–피후원 권력 비대칭”</em>을 조정할 수 있게 했고, 태그(<code>맹우</code>)와 친밀도(<code>-2</code>)가 모순되면 충돌 경고를 띄웁니다.</li>
            <li><strong>쌍방·단방향 시점 구분과 시기별 관계 변화(<code>RelationshipPhase</code>)</strong>: 양쪽이 합의한 대칭 관계(<code>MUTUAL</code>)와 한쪽 인물 시점에서 기록한 단방향 관계(<code>SUBJECT / OTHER</code>)를 구분하고, 처음엔 동지·후원자였다가 정적으로 돌아선 경우 <strong>기간별 스냅샷(<code>RelationshipPhase</code>)과 계기가 된 생애 사건(<code>PersonLifeEvent</code>)</strong>을 묶어 시간에 따른 관계 변화를 남기게 만들었습니다.</li>
            <li><strong>등록 단계 AI 인간관계 후보 즉시 조정 및 미등록 인물 중첩 생성</strong>: 인물을 AI 초안으로 등록하면 마지막 단계에 추출된 인간관계 후보가 뜨며, 줄 안의 점(<code>-2…+2</code>)을 눌러 친밀도를 바로 고쳐 추가할 수 있습니다. 상대가 아직 DB에 없는 미등록 인물이면 화면을 이탈하지 않고 그 자리에서 <code>[인물 등록]</code>으로 상대방의 AI 초안 중첩 모달을 열어 인물을 생성하자마자 관계까지 자동 연결합니다.</li>
          </ul>

          <h4 class="cs-h4">4. 생애 공간 이동 지도 · 전임/후임 계승 · 동시대 인물 비교</h4>
          <ul class="cs-list">
            <li><strong>생애 이동 궤적 지도와 직책 계승·내각 동료 연결</strong>: 인물 상세에서 출생지·생애 연보 활동지·사망지를 시간순으로 잇는 <strong>생애 공간 이동 지도(<code>PersonLifeTrajectoryMap</code>)</strong>를 그리고, 맡았던 각 관직·원수 직책마다 <strong>전임자·후임자 계승 상자(<code>SuccessionBox</code>)</strong>와 같은 내각에서 함께 일한 각료 목록으로 바로 건너뛸 수 있게 이었습니다.</li>
            <li><strong>동시대 인물·정상 비교와 본문 엔티티 툴팁</strong>: 해당 인물의 생존·재임 기간과 겹치는 <strong>동시대 인물·각국 정상 비교 띠(<code>ContemporariesStrip</code>)</strong>와 다중 인물 생몰·재임 매트릭스 비교 뷰를 제공하며, 줄글 약력 안에 등장하는 다른 인물·국가·가문·용어를 누르면 페이지를 벗어나지 않고 요약 툴팁으로 즉시 확인할 수 있습니다.</li>
          </ul>

          <pre class="cs-code"><code>// geometry.ts — 화면 렌더링과 분리한 너비 계산 함수: 손자녀 세대 폭을 재귀 합산해 분기선과 카드 배치가 공유
export function descendantSlotWidths(nodes: FamilyTreePerson[], childrenOf: Map&lt;string, FamilyTreePerson[]&gt;,
  depth: number, maxDepth: number, visited: Set&lt;string&gt;): number[] {
  return nodes.map((node) =&gt; {
    const next = nextGenOf(node, childrenOf, depth, maxDepth, visited); // 중복 조상 무한 순환 차단
    const nextVisited = new Set(visited).add(node.id);
    return Math.max(NODE_W, descendantsRowWidth(next, childrenOf, depth + 1, maxDepth, nextVisited));
  });
}</code></pre>
        `,
      },
      {
        id: "ai-matching",
        badge: "07",
        label: "초안 추출·외래키 검증과 빈 칸 보호",
        title: "기사·요약글로 초안을 채우되, DB 외래키(ID) 연결 검증과 작성 글 보호는 서버 코드로 통제한 기록",
        meta: "KoreanNameSimilarity.java · AiEventCausalLinksService · AiEventGapFillService · MilitaryUnitMatcher",
        html: `
          <p class="cs-lead">
            국가·사건·인물이 모두 외래키(ID)로 맞물려 있다 보니 새 사건 하나를 등록할 때마다 기존 항목 수십 건을 찾아 이어야 했습니다. 기사·요약글로 초안을 뽑는 AI 도우미를 붙였으나, LLM 반환값만 믿고 저장하자 곧바로 동명이인 오연결과 기존 글 덮어쓰기가 발생해 <strong>매칭 검증과 요청 스키마 조립을 서버 코드로 분리</strong>했습니다.
          </p>

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <a href="/shots/papyrus-event-form.webp">
                <img src="/shots/papyrus-event-form.webp" alt="AI 초안 반영 및 미등록 인물·조직·근거 확인 배너가 표시된 사건 등록 화면" loading="lazy" />
              </a>
              <figcaption><strong>AI 초안 반영 후 서버 검증 배너 (클릭 시 확대)</strong> — DB 정본과 일치하는 항목만 채우고, 확신이 낮은 항목은 자동 생성 대신 상단에 <code>미등록 인물 1 · 미등록 조직 2 · 근거 확인 필요 3</code>으로 보류합니다.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-causal-ai.webp">
                <img src="/shots/papyrus-causal-ai.webp" alt="SQL 후보 제한 원인 사건 추천 화면" loading="lazy" />
              </a>
              <figcaption><strong>실존 후보 번호(<code>E1~E60</code>) 제한 인과 추천 (클릭 시 확대)</strong> — 없는 사건명을 지어내지 못하도록 SQL로 추린 실존 인접 사건 번호 안에서만 고르게 막았습니다.</figcaption>
            </figure>
          </div>

          <h4 class="cs-h4">1. 오연결을 겪으며 서버 코드에 넣은 세 가지 외래키 검증 규칙</h4>
          <ul class="cs-list">
            <li><strong>인물 표기 흔들림 매칭과 <code>김민수/김민주</code> · <code>부자(Jr.)</code> 오매칭 차단</strong>: 기사마다 표기가 달라도 같은 인물을 찾도록 <code>① 영문 원어·별칭(Jensen Huang ↔ 젠슨 황, Zelenskyy ↔ 젤렌스키) → ② 약칭·한자 → ③ 한글 자모 편집거리 1(도널드 트럼프 ↔ 도날드 트럼프)</code> 순으로 대조했습니다. 그러다 짧은 한국 이름 <strong><code>김민수 ↔ 김민주</code>가 한 사람으로 묶이거나 <code>도널드 트럼프 ↔ 도널드 트럼프 주니어(Jr.)</code> · <code>조지 H. W. 부시 ↔ 조지 W. 부시</code>가 합쳐지는 오류</strong>를 겪고, <strong>3글자 이하 자모 유사 제외(<code>minLen = 4</code>)·세대 접미어(<code>Jr./Sr.</code>·이니셜) 및 활동 시기 불일치 즉시 탈락</strong> 규칙을 넣었습니다.</li>
            <li><strong>시대별 동명 국가 존속기간 검증과 보류</strong>: 1950년 기사 속 ‘러시아(소련)’가 현대 러시아로 이어지지 않도록 사건 연도와 국가 존속기간(<code>isPeriodCompatible</code>)을 대조하고, 애매하면 억지 연결 대신 검토 배너로 보류합니다.</li>
            <li><strong>원인·결과 사건의 자유 생성 차단(<code>E1~E60</code>)</strong>: 선행 사건을 자유롭게 적게 하자 DB에 없는 사건명을 지어내 링크를 걸 수 없었습니다. 호출 전 <strong>SQL로 국가·분야·시기 인접 실존 사건 최대 60건만 추려 <code>E1~E60</code> 번호</strong>만 선택하게 바꿨습니다.</li>
          </ul>

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <a href="/shots/papyrus-gap-fill.webp">
                <img src="/shots/papyrus-gap-fill.webp" alt="비어 있는 칸만 요청해 채우는 빈 칸 채우기 화면" loading="lazy" />
              </a>
              <figcaption><strong>비어 있는 칸만 요청 조립 (클릭 시 확대)</strong> — 이미 작성된 제목·개요는 요청 키에서 아예 빼서 덮어쓰기를 막습니다.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-military-orbat.webp">
                <img src="/shots/papyrus-military-orbat.webp" alt="참전 군부대 편성 및 진영 대조 화면" loading="lazy" />
              </a>
              <figcaption><strong>정규 군부대 분리 및 진영 편성 (클릭 시 확대)</strong> — 일반 조직과 분리된 참전 군부대 편성과 양측 목표·전술 대조.</figcaption>
            </figure>
          </div>

          <h4 class="cs-h4">2. 프롬프트 지시만으로 안 고쳐져서 요청 스키마와 테이블을 손본 4건</h4>
          <table class="cs-table">
            <thead>
              <tr>
                <th>실제로 겪은 증상</th>
                <th>추적한 원인</th>
                <th>프롬프트 대신 적용한 코드 수정</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>작성 중이던 글을 AI가 덮어씀</strong></td>
                <td>전체 스키마로 요청한 뒤 “기존 값은 유지하라”고만 지시해 사람이 다듬은 제목·개요까지 재작성함</td>
                <td>현재 레코드에서 <strong>비어 있는(<code>null</code>) 칸만 추려 매 요청마다 응답 스키마를 조립</strong>해 출력 키 자체를 제거하고 1클릭 <code>되돌리기</code> 지원</td>
              </tr>
              <tr>
                <td><strong>초안이 잘리고 경량 모델로 강등됨</strong></td>
                <td>연도를 정수(<code>INTEGER</code>)로 두자 <code>1940051010000…</code>처럼 숫자가 길게 출력되며 JSON이 잘렸고, 상위 모델 장애로 오인돼 경량 모델로 강등됨</td>
                <td>날짜를 <strong><code>YYYY-MM-DD</code> 문자열 + 전 항목 필수(모르면 <code>null</code>)</strong>로 고정하고, 잘린 JSON은 내부 <code>422</code>로 분리해 불필요한 강등 방지</td>
              </tr>
              <tr>
                <td><strong>정규 군부대가 일반 조직에 섞임</strong></td>
                <td>전쟁 기사 입력 시 <code>흑해 함대·제1보병사단</code>이 <code>UN·기업</code>이 들어가는 일반 조직 목록에 매번 섞여 나옴</td>
                <td><code>MilitaryUnit</code>(군종·편제·진영) 테이블을 분리하고 잘못 분류된 부대를 걸러내 국가 접두어 정규화 후 양측 진영 편성에 연결</td>
              </tr>
              <tr>
                <td><strong>약력 주제 쏠림과 미래 시점 창작</strong></td>
                <td>동명이인 구분용 <code>이름 (사건명)</code>을 본문 주제로 오인하고, 3개 탭을 따로 호출하자 중복과 미래 일을 지어냄</td>
                <td>식별 단서는 <code>contextHint</code>로 격리하고, <code>배경·전개·여파</code> 3탭은 단일 JSON으로 한 번에 생성한 뒤 기준 연도 이후 문장 제거</td>
              </tr>
            </tbody>
          </table>

          <pre class="cs-code"><code>// KoreanNameSimilarity.java — 짧은 한국 이름(김민수/김민주) 묶임을 막기 위해 4글자 이상만 자모 편집거리 1 허용
public static boolean isNearSpelling(String left, String right, int minLen) {
    if (left.codePointCount(0, left.length()) &lt; minLen || right.codePointCount(0, right.length()) &lt; minLen) {
        return false;
    }
    return editDistance(toJamoTokens(left), toJamoTokens(right)) &lt;= 1;
}</code></pre>
        `,
      },
      {
        id: "ai-governance",
        badge: "08",
        label: "트랜잭션 분리·한도 우회와 보안 기준",
        title: "장시간 AI 호출의 DB 트랜잭션 분리·한도 우회, 코딩 AI 통제 규칙, 그리고 보안·운영 과제",
        meta: "GeminiClientService.java · CLAUDE.md · /dev-worklog · JUnit 5",
        html: `
          <p class="cs-lead">
            외부 AI 호출이 길어질 때 서버 DB 커넥션이 마르지 않게 트랜잭션을 분리하고 한도 초과 시 대체 모델로 자동 우회하게 만들었으며, 개발 과정에서 코딩 AI가 기존 기능을 망가뜨리지 못하도록 작업 규칙과 보안 기준을 세워 운영하고 있습니다.
          </p>

          <h4 class="cs-h4">1. DB 커넥션 점유 분리(<code>@Transactional</code> 밖 호출)와 한도 초과 시 대체 모델 자동 우회</h4>
          <p class="cs-p">
            외부 Gemini HTTP 호출은 응답까지 10~25초가 걸릴 수 있어, <code>@Transactional</code> 안에서 호출하면 대기 시간 내내 <code>HikariCP</code> DB 커넥션을 붙잡아 풀이 고갈됩니다. 후보·현재 상태 조회는 짧은 읽기 트랜잭션으로 먼저 끝내 커넥션을 반납하고, 외부 AI 호출과 검증은 트랜잭션 밖에서 타임아웃을 걸어 처리한 뒤 사용자가 저장을 확정할 때만 짧은 쓰기 트랜잭션을 열도록 분리했습니다. 또한 <strong>일일 한도 소진(<code>PerDay 429</code>)은 60분 제외</strong>, <strong>분당 혼잡(<code>429/503</code>)은 90초 제외</strong>, <strong>절단 응답(<code>422</code>)은 5분 제외</strong>로 대기 시간을 나누어 다음 가용 모델로 우회하고, 모두 막히면 규칙 기반 초안으로 폴백해 입력 작업이 멈추지 않게 했습니다.
          </p>

          <figure class="cs-fig">
            <a href="/shots/papyrus-dev-worklog.webp">
              <img src="/shots/papyrus-dev-worklog.webp" alt="개발자 작업 게시판 dev-worklog 화면" loading="lazy" />
            </a>
            <figcaption><strong>개발 작업 게시판(<code>/dev-worklog</code>)</strong> — 기능 수정·리팩터링마다 변경 파일과 설계 메모를 <code>dev-worklog.json</code>에 남겨 작업 맥락이 끊기지 않게 관리했습니다.</figcaption>
          </figure>

          <h4 class="cs-h4">2. 기능 누락 원복을 겪은 뒤 세운 코딩 AI 작업 통제 규칙</h4>
          <ul class="cs-list">
            <li><strong>Flyway 마이그레이션 · JPA 엔티티 정본 수정 순서 고정</strong>: 코딩 AI가 기존 마이그레이션 SQL 파일을 덮어쓰거나 엔티티와 테이블 제약을 어긋나게 고치던 혼선을 막기 위해, 프로젝트 루트 작업 규칙 문서(<code>CLAUDE.md</code>)에 도메인별 JPA 엔티티와 신규 버전 Flyway 스크립트 작성 순서를 최상단 원칙으로 못 박았습니다.</li>
            <li><strong>다크 모달 배경색 10종 난립 → 전수 확인 후 공용 규칙 통일</strong>: 기능마다 모달을 따로 만들게 두었더니 인물 등록 모달만 색이 다른 문제를 발견했고, 전수 확인 결과 다크 모달 배경색만 <strong>10종</strong>으로 갈라져 있었습니다. 개별 스타일 작성을 막고 모달 배경 스타일과 열림·닫힘 동작을 공용 모듈과 훅으로 통일했습니다.</li>
            <li><strong>작은 단위 테스트 검증과 민감 설정 격리</strong>: 초기에 큰 화면 수정을 한 번에 맡겼다가 기존 입력 기능이 빠져 되돌린 뒤로 <code>docs/*-review.md</code> 사전 설계 검토 → 작은 단위 분할 → 백엔드(<code>JUnit 5</code>)·프론트(<code>tsc</code>) 통과 순서를 지켰고, <code>application.yml</code> 프로필 분리와 OS 환경변수 주입으로 API 키·DB 접속정보를 코드와 AI 컨텍스트에서 격리했습니다.</li>
          </ul>

          <h4 class="cs-h4">3. 보안 보강과 데이터 운영 중 계속 다듬고 있는 과제</h4>
          <ul class="cs-list">
            <li><strong>인증·권한 기본 차단(<code>Fail-Closed</code>) 전환과 외부 AI 전송 전 민감정보 마스킹</strong>: 초기 구현 속도를 우선하며 길게 두었던 토큰 수명(<code>30일 → 15분</code> 단축, DB 기반 리프레시 토큰 회수 및 로그인 시도 제한)과 조건 누락 시 통과되던 소유권 검사를 기본 차단으로 바로잡았습니다. 이어서 원문을 외부 Gemini API로 보낼 때 <strong>연락처·계좌·생존 인물 비공개 정보나 대외비 문서가 그대로 넘어가지 않도록 전송 전 서버 마스킹·차단 필터</strong>를 보강하고 있습니다.</li>
            <li><strong>외부 공개를 위한 조회 화면과 편집·AI API 경로 분리</strong>: 지금까지는 데이터를 쌓느라 편집·AI 입력 기능과 탐색 화면을 한 웹앱에서 함께 썼지만, 외부 공개 시에는 비로그인·일반 조회 경로에서 쓰기 및 외부 AI 호출 API를 완전히 분리해 임의 호출로 API 비용이 새거나 검증된 정본 데이터가 변조되지 않게 막는 구조를 준비하고 있습니다.</li>
            <li><strong>시각화가 비어 보이지 않게 데이터 빈칸 메우기 &amp; <code>10~25초</code> 대기 줄이기</strong>: 도시 이름만 있고 위경도 좌표가 없는 기존 사건에 지명 기반 좌표 후보를 일괄 찾아 확인 후 찍어 주는 도구를 보강하고, 20여 개 칸 일괄 추출로 10~25초씩 걸리는 대기를 줄이기 위해 짧은 핵심 연결(날짜·국가·인물) 우선 반환과 긴 본문 호출 분리를 진행하고 있습니다.</li>
          </ul>
        `,
      },
    ],
  },

  bodumcare: {
    kicker: "실무 프로젝트 · ㈜엠게임 개발팀 대리 (2023.04 ~ 2025.11 · 2년 8개월)",
    title: "보듬케어 — 웹·모바일 장기요양 통합 SaaS 아키텍처와 청구·인프라 설계",
    summary:
      "원래 프레임워크 없는 PHP API(DB 프로시저 의존) + React(JS) 단일 웹으로만 운영되던 장기요양 ERP에서 정산 검증 불가·타입 단절·파일 세션 기반 모바일 확장 한계·주간 90분 배포 중단을 해결하기 위해, 일일 센터 운영 중단 없이 NestJS 백엔드를 도입(/api/v2 경로 분기)하고 5개 제품군 웹·모바일 멀티 앱(React · RN · Next.js · Nx)과 Kubernetes 무중단 배포 플랫폼으로 전환·확장한 2년 8개월의 기록입니다.",
    links: [
      { label: "서비스 사이트 (bodumcare.com)", href: "https://www.bodumcare.com" },
    ],
    tabs: [
      {
        id: "roadmap",
        badge: "01",
        label: "PHP+React 한계와 NestJS 점진 전환",
        title: "왜 기존 PHP + React 구조에 NestJS를 도입했고, 센터 운영 중단 없이 어떻게 전환했나",
        meta: "기존 PHP + React(JS) → TypeScript · NestJS · React/RN/Next.js · Nx Monorepo · MariaDB 물리 분리 · K8s",
        html: `
          <p class="cs-lead">
            합류 당시 보듬케어는 <strong>프레임워크 없는 <code>PHP</code> API(DB 프로시저 의존) + <code>React(JS)</code> 센터 단일 웹</strong>으로만 운영되고 있었습니다. 백엔드와 프론트 간 응답 타입 불일치, 버전 관리 밖 프로시저에 묻힌 정산 로직의 테스트 불가, 도메인에 묶인 PHP 파일 세션으로 인한 모바일·세무 앱 확장 한계, <code>wkhtmltopdf</code> 출력 장애와 주간 90분 점검 배포가 한꺼번에 발목을 잡았습니다. 매일 센터가 출결·돌봄 기록과 월초 공단 청구에 쓰는 서비스라 멈추고 새로 짤 수 없었기 때문에, <code>/api/v2</code> 경로 분기로 <strong><code>NestJS</code> 서버를 도입</strong>해 기존 <code>PHP + React</code>와 공존시키며 현재의 5개 제품군 모노레포·K8s 구조로 옮겼습니다.
          </p>

          ${BODUMCARE_ARCH_SVG}

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <a href="/shots/bodum-staff-erp.webp">
                <img src="/shots/bodum-staff-erp.webp" alt="보듬케어 센터 통합 운영 ERP 화면" loading="lazy" />
              </a>
              <figcaption><strong>센터 통합 운영 ERP 웹 (클릭 시 확대)</strong> — 수급자 관리, 요양급여제공기록, 건보공단 청구 및 본인부담금 정산이 한 흐름으로 이어집니다.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/bodum-mobile-suite.webp">
                <img src="/shots/bodum-mobile-suite.webp" alt="보듬케어 현장 직원 및 보호자 모바일 앱 3종 화면" loading="lazy" />
              </a>
              <figcaption><strong>현장 직원 · 보호자 · 재활 모바일 앱</strong> — 현장 요양기록(<code>staff</code>), 보호자 송영·바이탈(<code>protector</code>), 보행 근력 평가(<code>TUG</code>)가 단일 타입 SDK로 연동됩니다.</figcaption>
            </figure>
          </div>

          <table class="cs-table">
            <thead>
              <tr>
                <th>아키텍처 계층</th>
                <th><code>NestJS</code> 도입 후 현재 플랫폼 구성</th>
                <th>기존 <code>PHP + React</code> 구조에서 해결한 한계</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. 백엔드 · 독립 인증 · 이종 DB 통합</strong></td>
                <td><code>NestJS(api · biz-api)</code> + <code>Prisma·Kysely</code> 기반 서버, 4개 앱 독립 JWT·메뉴 권한 가드, 스마트 키오스크·재활 물리 DB 매핑 및 공단 스냅샷 검증</td>
                <td>도메인 종속 PHP 파일 세션과 버전 관리 밖 DB 프로시저에 묶여 있던 기존 <code>PHP</code> API를 <code>/api/v2/*</code> 경로 분기로 중단 없이 단계 대체</td>
              </tr>
              <tr>
                <td><strong>2. 멀티 클라이언트 &amp; 사내 Verdaccio 격리</strong></td>
                <td><code>Nx 20</code> 단일 모노레포에서 <code>@bodumcare/api-sdk(Nestia)</code>로 서버·앱 타입을 일치시키고, 외주 협업 시 사내 <code>Verdaccio</code>로 SDK·공통 UI/린트만 읽기 전용 배포</td>
                <td><code>PHP ↔ React(JS)</code> 언어 분리로 반복되던 타입 불일치를 없애고, 핵심 정산 로직·스키마가 담긴 모노레포 원본을 외부에 노출하지 않고 협업</td>
              </tr>
              <tr>
                <td><strong>3. 물리 DB 분리 &amp; 원클릭 로컬 세팅 GUI</strong></td>
                <td>운영·감사로그(90일 자동 파기)·인지재활 3개 물리 MariaDB 분리, 미이관 프로시저·권한 자동 시딩 컨테이너화 및 윈도우 원클릭 로컬·DB 관리 GUI 제작</td>
                <td><code>Prisma</code> 미지원 프로시저(운영 전용 <code>DEFINER</code> 계정 충돌)·3개 DB 덤프·Windows <code>hosts</code> 도메인 10여 개 때문에 이틀 걸리던 로컬 구축을 당일 착수로 단축</td>
              </tr>
              <tr>
                <td><strong>4. Jenkins · K8s 무중단 배포</strong></td>
                <td>동적 빌드 파드 + <code>Nx affected</code> + 청구 통합 테스트 + 선행 Migrate Job + <code>maxUnavailable: 0</code> 롤링 배포 및 독립 <code>CronJob</code> 배치</td>
                <td>매주 목요일 90분 정기점검과 수동 파일 비교·FTP 업로드를 없애고 상시 배포 및 월초 청구 피크 오토스케일링(<code>HPA 2~6</code>) 운영</td>
              </tr>
            </tbody>
          </table>
        `,
      },
      {
        id: "backend-nhis",
        badge: "02",
        label: "프로시저 전환·멀티 앱 인증·청구 검증",
        title: "580여 개 프로시저 이중 관리에서 Prisma·Kysely 전환, 4개 앱 독립 인증·이종 물리 DB 연동 및 청구 스냅샷 검증",
        meta: "NestJS · Prisma + Kysely<DB> · 4개 앱 독립 JWT · PartnerMenuAuthGuard · 재활 물리 DB 매핑 · 청구 통합 테스트",
        html: `
          <p class="cs-lead">
            버전 관리 밖에 있던 580여 개 스토어드 프로시저를 두 가지 관리 파일로 먼저 통제한 뒤 <code>Prisma · Kysely</code>로 단계 이관하고, 단일 도메인에 묶여 있던 PHP 세션을 4개 서비스별 독립 인증·메뉴 권한 가드로 분리해 모바일 앱·스마트 재활 기기(별도 물리 DB)·건보공단 청구 스냅샷 검증까지 하나의 백엔드로 이었습니다.
          </p>

          <h4 class="cs-h4">1. 프로시저 매핑 명세·단일 루틴 파일로 먼저 통제한 뒤 <code>NestJS · Prisma · Kysely</code>로 바꾼 과정</h4>
          <ul class="cs-list">
            <li><strong>1단계 · 두 가지 프로시저 관리 파일로 영향 범위와 변경 이력 통제</strong>: 기존 PHP 서버는 REST 주소가 아니라 5자리 호출 코드(예: <code>C0127 · F0001 · H0023</code>)를 받아 설정 파일에서 경로를 찾고 DB 프로시저(524개)·함수(59개)를 호출해 코드만 봐서는 연결 관계를 알기 어려웠습니다. 그래서 <strong>① <code>화면 위치 ↔ 5자리 호출 코드 ↔ 프로시저명(sp_...) ↔ 입출력 JSON·반환 코드</code>와 수정 이력을 정리한 관리 문서</strong>를 만들어 수정 전마다 먼저 확인했고, <strong>② 프로시저·함수 본문을 단일 코드 파일(<code>create-if-not-exists-routines.ts</code>, 약 2.8만 줄)</strong>로 추출해 실서버 <code>mysqldump</code>와 정규식 비교(Diff) 후 반영했습니다.</li>
            <li><strong>2단계 · 동시 수정 충돌·로컬 세팅 난제를 겪고 <code>Prisma + Kysely</code>로 전환</strong>: 기능 하나를 고칠 때마다 두 관리 파일을 함께 뒤져야 해 병합 충돌이 잦았고, 특히 <code>Prisma migrate</code>로는 프로시저가 생성되지 않고 실서버 덤프에 지정된 운영 전용 계정(<code>DEFINER</code>) 때문에 로컬에서 생성·호출 권한 오류가 나는 등 <strong>개발 환경을 세팅하는 것부터 큰 장벽</strong>이 됐습니다. 이를 근본적으로 풀기 위해 <code>/api/v2</code>로 <code>NestJS</code>를 도입하며 스키마·단순 CRUD는 <code>Prisma</code>로, 복잡한 다중 조인·집계 프로시저는 <strong><code>.prisma</code> 스키마에서 DB 타입(<code>DB · LogDB</code>)을 자동 생성해 쓰는 <code>Kysely</code></strong>로 도메인별로 쪼개 옮겼고 수기 명세표는 <code>Nestia(@bodumcare/api-sdk)</code> 자동 생성으로 대체했습니다.</li>
          </ul>

          <h4 class="cs-h4">2. 4개 서비스별 독립 JWT · 리플렉션 메뉴 권한 가드와 스마트 재활·측정 기기 물리 DB 통합</h4>
          <ul class="cs-list">
            <li><strong>단일 도메인 파일 세션을 대체한 주체별 독립 JWT와 메뉴 가드</strong>: PC 웹 하나에 묶여 있던 PHP 세션 대신 보호자 앱(<code>Protector</code>)·스마트 재활 테이블(<code>TabBrain</code>)·세무 파트너 웹(<code>Partner</code>)·백오피스(<code>Admin</code>)별 Passport JWT 전략과 리프레시 토큰 트랜잭션을 분리하고, 파트너 웹은 컨트롤러·메서드 <code>@MenuId</code> 메타데이터를 <code>Reflector</code>로 검사하는 <code>PartnerMenuAuthGuard</code>로 계정별 접근 메뉴를 제어했습니다.</li>
            <li><strong>현장 동시 입력 분리 · 이중 전자동의서 · 재활 전용 물리 DB 매핑</strong>: 차량 동승 다중 입력 시 덮어쓰기가 나던 송영 API를 단건 승하차 <code>PATCH</code>로 분리하고 현장 앱 이중 자필 전자동의서 보관·알림을 구현했습니다. 또한 별도 물리 DB를 쓰는 스마트 인지 테이블·혈압/체온 측정 키오스크·보행 근력 평가(<code>TUG</code>) 기록을 센터 메인 DB 어르신 계정과 매핑해 기기 측정값이 센터 간호 일지와 보호자 앱 건강 리포트에 함께 반영되게 이었습니다.</li>
          </ul>

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <a href="/shots/bodum-nhis-sync.webp">
                <img src="/shots/bodum-nhis-sync.webp" alt="국민건강보험공단 업무포털 계약자 엑셀 연동 안내 화면" loading="lazy" />
              </a>
              <figcaption><strong>건보공단(롱텀) 업무포털 서식 양방향 연동</strong> — 오픈 API가 없는 공단 4종 엑셀 서식의 구/신양식을 자동 판별해 이중 입력을 없앴습니다.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/bodum-suga-notice.webp">
                <img src="/shots/bodum-suga-notice.webp" alt="장기요양보험 등급·시간별 급여수가 및 월 한도액 초과 본인부담 기준 화면" loading="lazy" />
              </a>
              <figcaption><strong>실센터 청구 스냅샷(<code>bills.spec.ts</code>) 검증</strong> — 등급·감경·월 한도 초과 분리 청구 케이스를 스냅샷 통합 테스트로 묶어 배포마다 대조했습니다.</figcaption>
            </figure>
          </div>

          <h4 class="cs-h4">3. 공단 4종 서식 동기화와 실운영 스냅샷 전수 대조로 잡은 과다 청구 버그</h4>
          <ul class="cs-list">
            <li><strong>공단 양방향 연동과 한도 초과 분리 청구</strong>: 계약자·청구상세(구/신양식 자동 판별)·급여계획·근무일정표 4종 양방향 파서·생성기와 월 한도 초과 미청구 항목 분리 청구, 식재료비 이력, 청구서 일괄 발행·취소 트랜잭션을 구축했습니다.</li>
            <li><strong>실운영 케이스 스냅샷 대조로 출시 전 차단한 파싱 오류</strong>: 실제 센터의 등급·감경·기초수급·등급외 케이스 수십 건을 정답 스냅샷 테스트셋(<code>bills.spec.ts</code>)으로 만들어 타사 청구 결과와 전수 대조하던 중, 신양식 공단 엑셀에 추가된 <strong>기관 보전금(<code>이동서비스비·방역지원금</code>)이 수급자 본인부담금에 섞여 합산되던 오류</strong>를 미리 찾아내 분리했습니다.</li>
          </ul>

          <pre class="cs-code"><code>// partner-menu-auth.guard.ts — Reflector 메타데이터 기반 계정×메뉴 권한 검증 (4개 앱 독립 JWT 분리)
const requiredMenuId = this.reflector.get&lt;number&gt;(MENU_ID_METADATA_KEY, handler) ?? this.reflector.get&lt;number&gt;(MENU_ID_METADATA_KEY, cls);
const hasMenu = await prisma.partnerAccountPartnerMenu.findUnique({
  where: { partnerAccountId_partnerMenuId: { partnerAccountId: user.id, partnerMenuId: requiredMenuId } },
});

// bills.spec.ts — 실운영 센터 등급·감경·한도초과 케이스 정답 스냅샷 통합 대조
expect(await billsService.issueBill(testCase.input)).toEqual(testCase.expectedSnapshot);</code></pre>
        `,
      },
      {
        id: "nx-docker-pki",
        badge: "03",
        label: "프로시저 로컬 원클릭 GUI & 사내 Verdaccio",
        title: "프로시저·3개 물리 DB 때문에 이틀 걸리던 로컬 세팅 원클릭 GUI와 원본 비공개 사내 Verdaccio 아키텍처",
        meta: "Nx 20 · Windows 로컬·DB 원클릭 관리 GUI · 프로시저 자동 시딩 · 사내 Verdaccio ACL 격리",
        html: `
          <p class="cs-lead">
            580여 개 스토어드 프로시저와 3개 물리 MariaDB, 도메인 분기 PHP 구조가 겹쳐 개발자 PC 한 대에 로컬 환경을 세팅하는 데만 이틀씩 걸렸고, 외주 개발사와 협업할 때도 핵심 정산 로직과 DB 스키마가 담긴 모노레포 소스를 함부로 열어줄 수 없었습니다. <strong>3개 DB·프로시저 시딩과 서버 기동을 버튼으로 묶은 윈도우용 원클릭 관리 GUI</strong>와 <strong>사내 <code>Verdaccio</code> 프라이빗 레지스트리 기반 패키지 격리 체계</strong>를 직접 구축해 두 문제를 함께 풀었습니다.
          </p>

          <h4 class="cs-h4">1. 왜 프로시저와 3개 물리 DB 때문에 로컬 환경 구축이 그토록 어려웠나, 그리고 어떻게 묶었나</h4>
          <ul class="cs-list">
            <li><strong>프로시저 계정 충돌·볼륨 초기화·로컬 도메인 분기가 겹친 세팅 장벽</strong>: ① <code>Prisma migrate</code>만으로는 580여 개 프로시저·함수가 생성되지 않아 로컬에서 기존 화면들이 동작하지 않았고, 실서버에서 떠온 덤프에 운영 DB 전용 계정(<code>DEFINER</code>)과 내부망 대역이 지정돼 있어 로컬 DB에서 생성·호출 권한 오류가 발생했습니다. ② 운영·감사로그·인지재활 3개 물리 MariaDB 컨테이너는 데이터 볼륨이 완전히 비어 있을 때만 초기 덤프가 적용되어 스키마를 갱신할 때마다 볼륨을 수동으로 정리해야 했으며, ③ Apache 도메인 분기 구조 때문에 관리자 권한 Windows <code>hosts</code>에 로컬 도메인 10여 개를 등록하고 <code>Volta</code>·터미널 7개 개별 실행까지 맞춰야 했습니다.</li>
            <li><strong><code>Nx 20</code> 통합과 3개 물리 DB·프로시저 자동 시딩 표준화</strong>: 개인 PC와 메신저에 흩어져 있던 장기요양 고시·기획 문서를 저장소 <code>doc/</code>으로 모으고 번들러가 다른 10개 앱·6개 패키지를 <code>Nx</code>로 통합했습니다. Docker DB 초기화 스크립트와 시딩(<code>seed.ts</code>)으로 3개 물리 DB·로컬 네트워크 계정 권한·미이관 프로시저가 한 번에 구성되게 표준화하고, <code>prebuild</code> 1회 후 의존성 재탐색을 생략해 7개 앱을 즉시 띄우는 <code>scripts/local.ts</code>를 만들었습니다.</li>
            <li><strong>윈도우용 원클릭 로컬·DB 세팅 &amp; 서비스 관리 GUI 제작</strong>: 매뉴얼을 보며 명령어를 치는 대신 <strong>① Windows <code>hosts</code> 로컬 도메인·환경변수 점검, ② Docker 컨테이너 및 3개 물리 MariaDB 볼륨 초기화·프로시저 시딩 재적용, ③ 전체/개별 앱 원클릭 시작·중지, ④ 프로세스 PID와 실제 TCP 포트(<code>:53306 · :50001 · :50002 · :8888 · :5173 · :3000</code>) 이중 상태 감시, ⑤ <code>@bodumcare/api-sdk</code> 원클릭 재생성, ⑥ 탭별 실시간 로그 확인 및 로컬 도메인 열기</strong>를 한 화면에 담아 당일 바로 개발에 착수할 수 있게 만들었습니다.</li>
          </ul>

          <div class="cs-svg-box">
            <div class="cs-svg-head">
              <strong>직접 제작한 윈도우용 로컬 개발 환경 · 3개 DB/프로시저 세팅 · 멀티 앱 관리 GUI 구성</strong>
              <span>Windows hosts 도메인 · Docker 3개 물리 MariaDB·프로시저 자동 시딩 · PID + 실제 TCP 포트 이중 감지 · SDK 재생성</span>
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

          <figure class="cs-fig">
            <a href="/shots/bodum-monorepo-tree.webp">
              <img src="/shots/bodum-monorepo-tree.webp" alt="Nx 단일 모노레포 apps 멀티 앱 디렉터리 구조" loading="lazy" />
            </a>
            <figcaption><strong>Nx 모노레포 <code>apps/</code> · <code>packages/verdaccio/</code> 구조</strong> — 내부 코어 앱들은 단일 워크스페이스에서 통합 관리하고, 외주 공유 대상만 별도 패키지로 분리 발행합니다.</figcaption>
          </figure>

          <h4 class="cs-h4">2. 외주 협업 시 코어 소스 유출을 막은 사내 <code>Verdaccio</code> 레지스트리와 팀 협업 기준</h4>
          <ul class="cs-list">
            <li><strong>왜 사내 <code>Verdaccio</code>를 구축해 패키지를 분리했나</strong>: 모바일 앱이나 외부 연동 화면을 외주 개발사·계약 인력과 협업할 때, 핵심 청구·세무 정산 로직과 3개 물리 DB 스키마가 모두 담긴 모노레포 원본 저장소 권한을 외부에 열어줄 수 없었습니다.</li>
            <li><strong>타입 SDK·공통 모듈만 분리 발행하고 계정별 권한(<code>ACL</code>) 격리</strong>: 백엔드 컨트롤러·DTO에서 <code>Nestia</code>로 요청·응답 타입과 호출 함수만 자동 추출한 <strong><code>@bodumcare/api-sdk · @biz/api-sdk</code></strong>, 공통 함수·공용 UI 컴포넌트, 공용 ESLint 설정 패키지, 착수용 스켈레톤만 사내 <code>Verdaccio</code>에 발행했습니다. <code>config.yaml</code>에서 발행(<code>publish/unpublish</code>) 권한은 사내 코어 개발자로 제한하고 외주 작업자에게는 <strong>읽기 전용(<code>readonly</code>) 토큰</strong>만 발급해, <strong>백엔드 원본 코드는 한 줄도 노출하지 않으면서도 최신 API 타입과 동일한 린트 규칙으로 독립 개발</strong>할 수 있게 만들었습니다.</li>
            <li><strong>구두 요청 대신 API 요청서 마크다운 양식과 코딩 가이드 자동화</strong>: 급한 변경도 메신저 말로만 넘기지 않고 저장소 내 <code>신규_API_요청</code> 양식(<code>YYYYMMDD_요청자_담당자.md</code>)으로 먼저 남겼으며, 기획 공백이 보이면 기획자까지 바로 짧은 회의를 열어 기준을 확정했습니다. 불변성(<code>let</code> 지양), 모호한 <code>info/data</code> 네이밍 금지, Safari 호환 <code>dayjs</code>, 배럴 파일(<code>index.ts</code>) 금지 규칙도 <code>coding-guidelines.md</code>와 공용 ESLint 패키지로 묶어 사내·외주 코드 품질을 통일했습니다.</li>
          </ul>
        `,
      },
      {
        id: "cicd-k8s",
        badge: "04",
        label: "Jenkins 동적 파드와 K8s 무중단 배포",
        title: "주간 정기점검 없는 상시 배포 파이프라인 구축과 롤아웃 502·유령 프로세스·중복 배치 해결",
        meta: "Jenkinsfile · BuildKit --secret · Kubernetes RollingUpdate · HPA(2~6) · CronJob",
        html: `
          <p class="cs-lead">
            매주 목요일 90분 동안 서비스를 내리고 수동 배포하던 절차를 Jenkins 동적 파드와 Kubernetes 롤링 배포로 전환하면서, 실제 운영 트래픽 위에서 마주친 종료 신호 누락과 <code>502</code> 응답 끊김을 하나씩 해결했습니다.
          </p>

          <figure class="cs-fig">
            <a href="/shots/bodum-deploy-before.webp">
              <img src="/shots/bodum-deploy-before.webp" alt="개편 전 수동 배포 매뉴얼 문서" loading="lazy" />
            </a>
            <figcaption><strong>K8s 자동화 직전 과도기 수동 배포 절차</strong> — 주간 90분 정기점검 공지 후 파일 비교와 실서버 중지 빌드를 수작업으로 진행하던 절차를 Jenkins·K8s 무중단 배포 파이프라인으로 바꿨습니다.</figcaption>
          </figure>

          <h4 class="cs-h4">무중단 파이프라인 설계와 실제 운영 트러블슈팅 3건</h4>
          <ul class="cs-list">
            <li><strong>동적 빌드 파드 &amp; 시크릿 메모리 마운트</strong>: 빌드 시에만 생성·소멸되는 3-컨테이너 K8s 파드에서 <code>Nx affected</code>로 변경 앱만 선별하고, 사내 <code>Verdaccio</code> 토큰은 이미지 레이어에 남지 않도록 <code>ENV/ARG</code> 대신 BuildKit <code>--secret</code> 메모리 마운트로만 주입했습니다. DB 스키마 변경 시에는 새 파드가 뜨기 전 단독 K8s <code>Job</code>으로 마이그레이션을 선행하고 실패 시 자동 <code>rollout undo</code>합니다.</li>
            <li><strong>1차(PM2) 유령 프로세스 해결</strong>: <code>npm start</code> 래퍼가 종료 신호(<code>SIGINT</code>)를 자식 프로세스에 넘기지 못해 구버전 프로세스가 포트를 계속 물고 있던 문제를 <code>next</code> 바이너리 직접 실행으로 해결했습니다.</li>
            <li><strong>2차(K8s) 롤아웃 간헐적 <code>502</code> 해결</strong>: 새 파드로 트래픽 경로(<code>EndpointSlice</code>)가 완전히 갱신되기 전에 이전 파드가 먼저 내려가며 순간적인 <code>502</code>가 발생하던 현상을 <code>maxUnavailable: 0</code> + <code>preStop: sleep 5</code> + <code>dumb-init</code> + Nest 종료 훅 조합으로 없앴습니다.</li>
            <li><strong>오토스케일링 시 배치 중복 실행 차단 &amp; DB 현실적 유지</strong>: 월초 청구 피크 대응을 위해 API 파드를 <code>HPA(2~6개)</code>로 늘리면서 기존 단일 프로세스 가정 스케줄러가 중복 실행되지 않도록 배치를 독립 K8s <code>CronJob(concurrencyPolicy: Forbid)</code>으로 물리 분리했고, I/O 안정성이 중요한 MariaDB 3개 물리 DB는 무리하게 파드에 넣지 않고 전용 서버로 유지했습니다.</li>
          </ul>

          <pre class="cs-code"><code>// Jenkinsfile 핵심 흐름 — 변경 앱 선별 → 타입·청구 통합 테스트 검증 → 시크릿 마운트 빌드 → 선행 Migrate → 롤아웃/자동 롤백
stage('1. Resolve Affected') { sh 'npx nx show projects --affected --type=app --base=&#36;{params.BASE_REF}' }
stage('2. Contract & Test')  { sh 'npx nx run api:prisma:generate && npx nx build api-sdk && npx nx run-many -t test' }
stage('3. BuildKit & Push')  { sh 'docker buildx build --secret id=verdaccio_token,src=.token --push .' }</code></pre>
        `,
      },
      {
        id: "quality-pdf-security",
        badge: "05",
        label: "빌드 지연 측정 · 벡터 PDF · 민감정보 보호",
        title: "웹 빌드 지연 원인 측정과 7개월간의 타입·린트 정비, 법정 벡터 PDF 전환 및 개인정보 보호",
        meta: "SpeedMeasurePlugin · @react-pdf/renderer · AES-256-GCM · iron-session · ULID",
        html: `
          <p class="cs-lead">
            짐작으로 고치지 않고 빌드 로더별 소요 시간과 배포별 에러 추이를 기록하며 줄였고, 장애가 잦던 구형 PDF 출력기와 어르신·종사자 민감정보 보호 계층을 정비했습니다.
          </p>

          <div class="cs-grid-3">
            <figure class="cs-fig">
              <a href="/shots/bodum-bundle-before.webp">
                <img src="/shots/bodum-bundle-before.webp" alt="분할 전 번들 트리맵" loading="lazy" />
              </a>
              <figcaption><strong>분할 전 번들 트리맵</strong> — 엑셀·UI 모듈이 초기 단일 청크에 몰린 상태.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/bodum-bundle-after.webp">
                <img src="/shots/bodum-bundle-after.webp" alt="분할 후 번들 트리맵" loading="lazy" />
              </a>
              <figcaption><strong>분할 후 번들 트리맵</strong> — <code>xlsx·jszip</code> 및 라우트 단위 지연 로딩 분리.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/bodum-vector-pdf.webp">
                <img src="/shots/bodum-vector-pdf.webp" alt="법정 서식 벡터 PDF 출력물" loading="lazy" />
              </a>
              <figcaption><strong>법정 서식 벡터 PDF</strong> — 종사자 인건비 의무 지출비율 검증서.</figcaption>
            </figure>
          </div>

          <h4 class="cs-h4">1. 기존 <code>React(JS)</code> 웹의 로더 병목 측정과 7개월간의 TypeScript·린트 정비</h4>
          <ul class="cs-list">
            <li><strong><code>babel-loader</code> 병목 제거</strong>: 기존 <code>React(Webpack)</code> 웹이 빌드에 약 100초씩 걸리던 원인을 <code>SpeedMeasurePlugin</code>으로 측정해 외부 패키지까지 다시 변환하며 약 70초를 쓰던 병목을 확인하고, <code>node_modules</code> 제외·<code>@mui</code> 트리셰이킹·무거운 엑셀 모듈 지연 로딩을 적용했습니다.</li>
            <li><strong>매 배포마다 정적 분석 에러 추이 기록</strong>: 초기 JS 기반 <code>React</code> 코드에 <code>NestJS</code> 도입과 맞춰 TypeScript 및 커스텀 린트 규칙(모호한 <code>Info·Data·Record</code> 금지·원본 배열 변이 차단)을 걸고, 7개월 동안 매 배포마다 에러 건수를 기록하며 누적된 타입·린트 에러(약 1,700건)를 꾸준히 줄였습니다.</li>
          </ul>

          <figure class="cs-fig">
            <a href="/shots/bodum-static-log.webp">
              <img src="/shots/bodum-static-log.webp" alt="7개월간 매 배포마다 기록한 정적 분석 타입·린트 에러 감축 로그" loading="lazy" />
            </a>
            <figcaption><strong>7개월간 매 배포마다 기록한 정적 분석 추이(<code>static-program-analysis.md</code>)</strong> — 새 린트 규칙을 넣은 뒤 검출된 기존 코드 부채를 팀과 함께 단계적으로 줄여 나갔습니다.</figcaption>
          </figure>

          <h4 class="cs-h4">2. <code>wkhtmltopdf</code> 좀비 프로세스 제거와 어르신·종사자 개인정보 보호</h4>
          <ul class="cs-list">
            <li><strong>기존 PHP <code>wkhtmltopdf</code> 좀비 프로세스를 대체한 핵심 법정 서식 20종 벡터 PDF 단계 전환</strong>: 기존 PHP 서버에서 가상 디스플레이(<code>xvfb-run + wkhtmltopdf</code>)로 문서를 찍어내며 좀비 프로세스를 주기적으로 강제 종료해야 하고 OS 배율마다 직인 위치가 밀리던 문제를 해결하기 위해, 출력 빈도와 법적 규격 민감도가 높은 급여명세서·인건비 비율 등 핵심 서식 20종부터 Next.js <code>@react-pdf/renderer</code> 벡터 PDF와 청크 분할 출력으로 전환했습니다.</li>
            <li><strong>민감 개인정보 보호</strong>: ① 주민등록번호 <code>AES-256-GCM</code> 암호화 저장 및 조회 API 응답 기본 마스킹, ② 어드민 토큰 브라우저 노출을 막는 Next.js <code>iron-session</code> 서버 쿠키 BFF, ③ 감사로그 전용 물리 DB 분리 및 90일 자동 파기, ④ 비로그인 알림톡 명세서 26자리 <code>ULID</code> 및 생년월일 5회 오류 시 당일 잠금(<code>HTTP 429</code>)을 적용했습니다.</li>
          </ul>
        `,
      },
    ],
  },

  "bodumcare-biz": {
    kicker: "실무 프로젝트 · ㈜엠게임 단독 풀스택 구축 (2025.02 ~ 2025.11)",
    title: "보듬케어 비즈 — 회계·세무 플랫폼 구축, Java·Tomcat 인증 서버 및 W4C 정부 인증",
    summary:
      "외주 초기 프로토타입만 있던 프로젝트를 인수해 회계·원천세·연말정산·4대보험 백엔드(biz-api), 세무 대행 파트너 웹(partner React FSD), Node.js 런타임 제약을 해결한 Java 21·Tomcat 11 공동인증서 서버, 바로빌 3종 전표 연동, 보건복지부 차세대 사회서비스정보시스템(W4C) 27개 공식 적합 인증까지 단독으로 구축했습니다.",
    links: [
      { label: "서비스 사이트 (bodumcare.com)", href: "https://www.bodumcare.com" },
    ],
    tabs: [
      {
        id: "biz-platform",
        badge: "01",
        label: "센터·세무대행 플랫폼 & 바로빌 연동",
        title: "센터·세무대행 투트랙 플랫폼(biz-api · partner) 단독 구축과 바로빌 3종 회계장부 자동화",
        meta: "biz-api (NestJS · Prisma) · partner (Vite · React 19 FSD) · @biz/api-sdk · 바로빌 SOAP 3종",
        html: `
          <p class="cs-lead">
            요양기관 원장님이 직접 관리하는 예결산·통장·전표 흐름과 세무·노무 대행 파트너사가 다수 기관을 한곳에서 기장·검토·신고하는 업무를 하나의 데이터 구조로 묶고, 금융 거래 수집부터 사회복지 재무회계 규칙 장부(<code>관·항·목·세목</code>) 출력까지 자동화했습니다.
          </p>

          <div class="cs-grid-3">
            <figure class="cs-fig">
              <a href="/shots/bodum-biz-dashboard.webp">
                <img src="/shots/bodum-biz-dashboard.webp" alt="보듬케어 비즈 대시보드 화면" loading="lazy" />
              </a>
              <figcaption><strong>보듬케어 비즈 통합 대시보드</strong> — 인건비 의무 지출비율, W4C 회계 전송, 원천세·4대보험 신고 현황 통합 관리.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/bodumcare-biz.webp">
                <img src="/shots/bodumcare-biz.webp" alt="관·항·목·세목 계정과목 설정 화면" loading="lazy" />
              </a>
              <figcaption><strong>사회복지 회계 계정과목 트리 (<code>partner</code>)</strong> — <code>관 → 항 → 목 → 세목</code> 위계에서 9자리 계정코드가 자동 조립됩니다.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/bodum-biz-ledger.webp">
                <img src="/shots/bodum-biz-ledger.webp" alt="결의서·현금출납장·총계정원장 회계장부 조회 및 일괄 출력 화면" loading="lazy" />
              </a>
              <figcaption><strong>결의서 · 현금출납장 · 총계정원장</strong> — 수집된 입출금 내역이 결의서 승인과 일괄 문서 출력으로 이어집니다.</figcaption>
            </figure>
          </div>

          <h4 class="cs-h4">1. 센터 · 세무대행 투트랙 백엔드(<code>biz-api</code>)와 FSD 프론트엔드(<code>partner</code>) 단독 구축</h4>
          <ul class="cs-list">
            <li><strong>예결산·전표·원천세·연말정산·4대보험 도메인 내재화</strong>: 외주 초기 프로토타입 이후 내재화를 전담해 본예산·추경(<code>budget</code>), 통장·입출금 결의서·원장(<code>bankbook · business</code>), 원천세·연말정산(<code>tax · year-end-settlement</code>), 4대보험 취득·상실·보수총액(<code>insure</code>) API를 구축했습니다.</li>
            <li><strong>React FSD 구조와 <code>@biz/api-sdk</code> 타입 연동</strong>: 다수 요양기관을 담당하는 세무 파트너 전용 웹(<code>partner</code>)을 Feature-Sliced Design(<code>pages · features · entities · shared</code>) 구조로 설계하고, <code>Nestia</code>로 자동 생성한 <code>@biz/api-sdk</code>를 사내 <code>Verdaccio</code>로 연동해 요청·응답 타입 오차를 없앴습니다.</li>
          </ul>

          <h4 class="cs-h4">2. 오픈뱅킹 인허가·심사 요건 사전 검토 후 바로빌 SOAP 3종 전환 및 중복 전표 차단</h4>
          <ul class="cs-list">
            <li><strong>인허가·일정 리스크 사전 확인 후 바로빌 중계 채택</strong>: 초기 기획이었던 금융결제원 오픈뱅킹 직연동을 먼저 검토해 전자금융업자에 준하는 자격 요건과 장기간의 보안심사·제휴 일정이 필요한 점을 확인하고, 출시 일정에 맞춰 즉시 상용 연동이 가능한 <strong>바로빌 SOAP 3종(<code>계좌 · 세금계산서 · 현금영수증</code>) 중계</strong>로 방향을 바꿨습니다.</li>
            <li><strong>장기 소급 분할 수집과 중복 전표 방지</strong>: 과거 1년 치 장부를 한 번에 소급 기장할 때도 외부 API 조회 기간 제한에 걸리지 않도록 구간을 자동 분할해 수집하고, 기간 중첩 재조회 시 같은 거래가 두 번 잡히지 않도록 거래 고유키 기준으로 차단해 결의서·현금출납장·총계정원장 잔액 정합성을 유지했습니다.</li>
          </ul>
        `,
      },
      {
        id: "tomcat-cert",
        badge: "02",
        label: "Java 21 · Tomcat 11 공동인증 서버",
        title: "Node.js에서 구동할 수 없는 C/JNI 공동인증 툴킷을 위해 직접 구축한 Java 21 · Tomcat 11 서블릿 컨테이너",
        meta: "Java 21 · Maven · Tomcat 11 (cert-manager.war) · JUSToolkit.jar + libUSToolkit.so · biz-api 연동",
        html: `
          <p class="cs-lead">
            세무·4대보험 대행과 기관 연계를 위해 각 요양기관의 공동인증서(<code>.pfx</code>)를 웹에서 전자서명 검증 후 안전하게 수집·보관해야 했으나, 인증기관 서버 모듈이 Java/C 네이티브(<code>JNI</code>) 전용이라 <code>NestJS(Node.js)</code> 서버에서 직접 로드할 수 없었습니다. 이를 해결하기 위해 <strong><code>Java 21 + Maven + Tomcat 11</code> 기반 인증서 검증·관리 서블릿 컨테이너(<code>cert-manager</code>)</strong>를 직접 개발해 이원화했습니다.
          </p>

          <div class="cs-grid-2">
            <div>
              <h4 class="cs-h4" style="margin-top:0;">구현 구조 — Tomcat 서블릿 검증 서버와 <code>biz-api</code> 암호화 연동</h4>
              <ul class="cs-list">
                <li><strong><code>Java 21 · Tomcat 11</code> 컨테이너 빌드 자동화</strong>: <code>Dockerfile</code> 안에서 리눅스 네이티브 라이브러리(<code>libUSToolkit.so</code>, <code>LD_LIBRARY_PATH</code>)와 <code>JUSToolkit.jar</code> 로컬 Maven 등록, <code>cert-manager.war</code> 패키징까지 한 번에 빌드되도록 구성해 개발·운영 환경별 라이선스만 주입하면 동일하게 구동되게 만들었습니다.</li>
                <li><strong>CMS 전자서명 검증 및 기관별 <code>.pfx</code> 격리 보관</strong>: 웹 표준 모듈에서 전달된 서명 데이터를 <code>JustoolkitService</code> 싱글턴 인스턴스의 <code>CMS_VerifySignedData</code>로 검증해 위변조 여부를 확인한 뒤 기관별 경로에 <code>.pfx</code> 인증서를 분리 저장·추출하는 서블릿(<code>ApiDispatcherServlet · UploadHandler · DownloadHandler</code>)을 구현했습니다.</li>
                <li><strong><code>biz-api</code> 인증서 메타데이터·비밀번호 암호화 관리</strong>: 인증서 비밀번호와 만료일·상태 관리는 <code>biz-api</code>(<code>CenterCertService</code>)에서 랜덤 IV 기반 <code>AES</code> 암호화로 DB에 분리 저장하고 일반 조회에서는 복호화 값을 노출하지 않도록 권한을 격리했습니다.</li>
              </ul>
            </div>
            <figure class="cs-fig">
              <a href="/shots/bodum-pki-cert.webp">
                <img src="/shots/bodum-pki-cert.webp" alt="Java Tomcat 공동인증 보안툴킷 서버 모듈 설치 및 검수 확인서" loading="lazy" />
              </a>
              <figcaption><strong>공동인증 보안툴킷 서버 모듈 설치·검수 확인서</strong> — <code>JUSToolkit.jar</code> · <code>libUSToolkit.so</code> · <code>PFX</code> 추출 및 암호화 패스워드 검증 모듈 구축 내역.</figcaption>
            </figure>
          </div>

          <pre class="cs-code"><code>// ApiService.java (Tomcat 11 · JDK 21 cert-manager.war) — CMS 전자서명 검증 후 기관별 .pfx 인증서 분리 보관
justoolkit toolkit = JustoolkitService.getInstance().getJustoolkit();
byte[] plainJson = toolkit.CMS_VerifySignedData(toolkit.UTIL_Base64Decode(signedData));
User centerUser = objectMapper.readValue(new String(plainJson, StandardCharsets.UTF_8), User.class);
Files.write(Path.of(Constant.SAVE_PATH, centerUser.id, fileName + ".pfx"), toolkit.UTIL_Base64Decode(b64PFX));</code></pre>
        `,
      },
      {
        id: "w4c",
        badge: "03",
        label: "보건복지부 W4C 27개 표준연계 인증",
        title: "27개 정부 연계 SOAP 인터페이스 구축과 Fault XML 복원·ARIA-256 구현을 통한 공식 적합 인증",
        meta: "W4cService (27개 인터페이스) · ARIA-256 0x20 패딩 · 원시 Fault XML 파서 · /w4c/verify",
        html: `
          <p class="cs-lead">
            장기요양기관의 예결산·결의서·원장·종사자·급여 데이터를 보건복지부 차세대 사회서비스정보시스템(W4C)으로 직접 전송하기 위해 <strong>27개 표준연계 SOAP 인터페이스와 사전 검증 체계</strong>를 단독으로 구축하고 정부 공식 적합 인증을 통과했습니다.
          </p>

          <div class="cs-grid-2">
            <div>
              <h4 class="cs-h4" style="margin-top:0;">표준연계 구축과 인증 과정에서 해결한 세 가지 문제</h4>
              <ul class="cs-list">
                <li><strong>1. 27개 연계 인터페이스 및 <code>/w4c/verify</code> 검증기 구축</strong>: 기관·예결산·전표·원장·인사·급여 등 27개 SOAP 클라이언트 모듈과 연결 상태·인터페이스별 단독/일괄 검증을 수행하는 <code>/w4c/verify/ping · spec · :interfaceID</code> API를 구축했습니다.</li>
                <li><strong>2. <code>nestjs-soap</code>가 삼키던 원시 Fault XML 복원 및 누락 스펙 역추적</strong>: 수신 서버가 오류(non-2xx)를 반환할 때 SOAP 라이브러리가 상세 원인이 적힌 XML 본문을 버리는 문제를 해결하기 위해, Axios 에러 응답에서 네임스페이스를 제거해 원시 <code>Fault XML</code>을 직접 파싱(<code>parseErrorXml</code>)하고 사회보장정보원 담당자와 패킷을 대조해 가이드에 누락된 필수 컬럼을 확정했습니다.</li>
                <li><strong>3. 정부 수신 규격에 맞춘 <code>ARIA-256</code> 공백(<code>0x20</code>) 패딩 구현</strong>: Node.js 기본 <code>PKCS#7</code> 패딩으로 전송 시 정부 수신 모듈에서 복호화에 실패하던 문제를 16바이트 블록 공백(<code>0x20</code>) 패딩 <code>ARIA-256-ECB</code> 암·복호화기 직접 구현으로 해결해 <strong>27개 전 항목 공식 적합 판정</strong>을 받았습니다.</li>
              </ul>
            </div>
            <figure class="cs-fig">
              <a href="/shots/bodum-w4c-cert.webp">
                <img src="/shots/bodum-w4c-cert.webp" alt="보건복지부 W4C 표준연계 공식 검증 결과서 공문" loading="lazy" />
              </a>
              <figcaption><strong>보건복지부 W4C 표준연계 공식 검증 결과서</strong> — 예결산·전표·종사자 등 27개 연계 테스트 전 항목 ‘적합’ 공식 인증을 획득했습니다.</figcaption>
            </figure>
          </div>
        `,
      },
    ],
  },

  "mgame-platforms": {
    kicker: "실무 프로젝트 · ㈜엠게임 병행 플랫폼 & ㈜핑고 커머스 백엔드 (2023.04 ~ 2026.07)",
    title: "누미네 마켓플레이스 · 쿠스 · 핑고 — 거래소·LLM·커머스 백엔드 구축",
    summary:
      "엠게임에서 보듬케어 개편을 주력으로 맡으면서 사내 신규 플랫폼 두 건(게임 아이템 코인 마켓플레이스, LLM 웹소설·채팅 서비스)의 백엔드 개발에 참여했고, 이후 핑고에서 쇼핑 커머스 플랫폼 백엔드 API를 개발했습니다.",
    links: [
      { label: "누미네 마켓플레이스 (market.numine.io)", href: "https://market.numine.io/games" },
    ],
    tabs: [
      {
        id: "numine-market",
        badge: "01",
        label: "누미네 마켓플레이스 및 지갑",
        title: "엠게임 대표 IP ‘귀혼M’ 게임 아이템 코인 거래 마켓플레이스 및 지갑 앱 연동 백엔드",
        meta: "TypeScript · NestJS · Prisma · MariaDB · market.numine.io",
        html: `
          <p class="cs-lead">
            엠게임 대표 모바일 게임 IP인 ‘귀혼M’ 등의 인게임 아이템을 자체 코인 기반으로 거래하는 웹 마켓플레이스(<code>market.numine.io</code>)와 Google Play 모바일 지갑 앱 연동 백엔드 개발(<code>2024.04 ~ 2024.06</code>)에 참여했습니다.
          </p>

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <a href="/shots/mgame-numine-items.webp">
                <img src="/shots/mgame-numine-items.webp" alt="누미네 마켓플레이스 실시간 아이템 매물 및 시세 화면" loading="lazy" />
              </a>
              <figcaption><strong>누미네 마켓플레이스 거래소 화면</strong> — 실시간 등록 아이템(<code>Recently Listed</code>)과 시세 조회, 지갑 연동 거래를 제공합니다.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/mgame-numine-market.webp">
                <img src="/shots/mgame-numine-market.webp" alt="누미네 마켓플레이스 연동 게임 목록 화면" loading="lazy" />
              </a>
              <figcaption><strong>연동 게임 라인업</strong> — ‘귀혼M(Ghost M Global)’, ‘영웅 온라인’ 등 게임별 마켓 카탈로그를 제공합니다.</figcaption>
            </figure>
          </div>

          <h4 class="cs-h4">담당 백엔드 영역</h4>
          <ul class="cs-list">
            <li><strong>마켓플레이스 상품·거래 API</strong>: 게임별 아이템 매물 등록, 상태 변경, 조건별 목록·시세 조회 및 거래 체결 흐름을 처리하는 백엔드 API를 구현했습니다.</li>
            <li><strong>모바일 지갑·계정 연동</strong>: 웹 마켓플레이스와 모바일 지갑 앱 사이의 계정 인증 및 코인 입출금·보유 내역 동기화 인터페이스 개발에 참여했습니다.</li>
          </ul>
        `,
      },
      {
        id: "coos-pinggo",
        badge: "02",
        label: "쿠스(LLM 플랫폼) · 핑고(커머스)",
        title: "외부 LLM 접목 웹소설·채팅 플랫폼(쿠스) 및 쇼핑 커머스(핑고) 백엔드 API 개발",
        meta: "TypeScript · NestJS · LLM API · 커머스 상품·주문 도메인",
        html: `
          <p class="cs-lead">
            생성형 AI 초기 도입기에 사내 신규 서비스로 추진된 웹소설·채팅 플랫폼 ‘쿠스’와, 쇼핑 커머스 플랫폼 ‘핑고’의 서버 API를 개발했습니다.
          </p>

          <h4 class="cs-h4">1. 쿠스 (Coos · 엠게임 · <code>2023.04 ~ 2024.04</code>)</h4>
          <ul class="cs-list">
            <li><strong>세계관·캐릭터 문맥 관리와 외부 LLM 연동</strong>: 작가가 설정한 작품 세계관·등장인물 설정 데이터를 관리하고, 외부 LLM API와 연동해 소설 이어쓰기 보조 및 캐릭터 대화 응답을 내려주는 백엔드 API를 개발했습니다.</li>
            <li><strong>파피루스 AI 설계의 밑거름</strong>: 이때 외부 모델 응답 지연과 출력 형식 흔들림을 서버 단에서 다뤄본 경험이, 이후 개인 프로젝트(Papyrus)에서 응답 형식을 고정하고 한도 초과·장애 원인에 따라 대체 모델로 자동 우회하는 로직을 직접 짜는 바탕이 됐습니다.</li>
          </ul>

          <h4 class="cs-h4">2. 핑고 (㈜핑고 개발팀 팀장 · <code>2026.05 ~ 2026.07</code> · 회사 폐업)</h4>
          <ul class="cs-list">
            <li>쇼핑 커머스 플랫폼의 회원·상품 카탈로그·주문 처리 백엔드 API 아키텍처 설계 및 개발을 총괄했습니다(경영상 사유로 인한 법인 폐업으로 종료).</li>
          </ul>
        `,
      },
    ],
  },

  baraem: {
    kicker: "실무 프로젝트 · 바램인터렉티브 개발팀 대리 (2021.04 ~ 2022.07 · 1년 4개월 · 총 12건)",
    title: "바램인터렉티브 — 대학 취업지원 통합 포털 · 다단계 수당 정산 쇼핑몰 · 세무·노무 ERP 구축",
    summary:
      "Laravel(PHP)과 MariaDB·Oracle 연동을 기반으로 동아대학교 취업지원실 통합 포털(스터디룸 공간 예약·비교과/취업상담 접수·학사 SSO·워크넷 연동), 다단계 판매 라인별 직급 승격과 차등 수수료가 배분되는 가전 렌탈·판매 쇼핑몰(렌쿠), 세무 관리 ERP(파인케어), 노무 자동화 시스템(일가다) 등 12건을 풀스택으로 구축했습니다. 주요 5건은 고객사 PM을 겸임해 스펙 검증·역제안부터 보안 자율점검까지 직접 이끌었습니다.",
    links: [
      { label: "아쿠아리움 아라마루 (aramaruaquarium.com)", href: "https://aramaruaquarium.com" },
    ],
    tabs: [
      {
        id: "donga-university",
        badge: "01",
        label: "동아대 취업지원 포털 (예약 · SSO · 워크넷)",
        title: "스터디룸·비교과·취업상담 예약부터 외부 취업 제휴, 학사 Oracle·SSO, 워크넷 API 역제안까지",
        meta: "Laravel 8 (PHP 8) · PM 겸임 · 학사 Oracle DB 연동 · KISA SEED SSO · 워크넷 OpenAPI",
        html: `
          <p class="cs-lead">
            동아대학교 대학일자리플러스센터(취업지원실) 전면 재구축 프로젝트(<code>2021.11 ~ 2022.01</code> 및 2차 고도화)에서 고객사 PM을 겸임하며 구축한 학생·컨설턴트 통합 포털입니다. 단순 공지 사이트가 아니라 <strong>스터디룸 공간 예약, 1:1 취업상담 신청, 비교과 프로그램·면접교육 선착순/대기접수, 외부 취업 솔루션(잡플래닛·위포트·에듀스 AI 자소서·토익 할인·다잇다 멘토링) 단일 진입, 추천채용 직무 알리미, 고용노동부 워크넷 진로·채용 연동</strong>이 한 시스템에서 돌아갑니다.
          </p>

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <a href="/shots/baraem-donga-portal.webp">
                <img src="/shots/baraem-donga-portal.webp" alt="동아대학교 취업지원실 학생용 메인 포털 화면 및 하단 Laravel 8 디버그바" loading="lazy" />
              </a>
              <figcaption><strong>동아대학교 취업지원실 학생 포털 (클릭 시 확대)</strong> — 취업상담 신청, 비교과 프로그램 접수, 스터디룸 예약, 토익 할인·잡플래닛·위포트·에듀스 AI 자소서 연동 및 우측 워크넷 채용·직업·학과 진로정보 화면.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/baraem-donga-admin.webp">
                <img src="/shots/baraem-donga-admin.webp" alt="동아대학교 대학일자리플러스센터 취업지원실 관리자 시스템 실제 화면" loading="lazy" />
              </a>
              <figcaption><strong>취업지원실 관리자 백오피스 (클릭 시 확대)</strong> — 회원·권한 관리, 추천채용, 비교과 프로그램, 스터디룸 예약/노쇼 제어, 접속 로그·통계 및 19개 직무 기반 ‘학생 알리미’ 설정 화면.</figcaption>
            </figure>
          </div>

          <table class="cs-table">
            <thead>
              <tr>
                <th>구축 영역</th>
                <th>현장 운영 요구사항과 제약</th>
                <th>실제 설계 및 구현 내용</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>1. 스터디룸 공간 예약과<br/>노쇼(No-Show) 제재</strong></td>
                <td>특정 학생들의 호실 독점과 무단 불참을 막고, 동반 이용 학생까지 학번 단위로 확인·통제해야 함</td>
                <td>예약 대표자와 <strong>동반 이용 학생 학번을 매핑(<code>room_reservation_students</code>)</strong>해 호실·시간대 중복을 막고, <strong>주 2회 예약 상한 · 노쇼 2회 누적 시 자동 예약 차단</strong> 및 관리자의 호실별 임시 폐쇄·예약 금지일 일괄 지정 기능을 구현</td>
              </tr>
              <tr>
                <td><strong>2. 비교과·면접교육 5단계<br/>정원/대기접수 &amp; 일정 연동</strong></td>
                <td>인기 취업 특강은 선착순 마감 후에도 취소자 대비 대기 접수를 받아야 하며, 상황에 따라 담당자 수동 개입도 필요함</td>
                <td>모집 기간·정원·대기 정원을 조합해 <strong><code>접수대기 → 접수중 → 대기접수중(정원 마감 시 자동 전환) → 대기접수마감 → 접수마감</code></strong> 5단계 자동 판정과 관리자 수동 상태 제어를 함께 설계하고 메인 <code>FullCalendar</code> 주요일정 달력에 실시간 연동</td>
              </tr>
              <tr>
                <td><strong>3. 학사 Oracle DB · <code>SEED</code><br/>암호화 SSO · 보안 감사</strong></td>
                <td>교내 포털 통합 로그인(<code>eXSignOn</code>)으로 학생·교직원 정보를 안전하게 넘겨받고 대학 정보보안 점검 기준을 충족해야 함</td>
                <td>SSO 리다이렉트 시 <strong><code>KISA SEED</code> 암호화로 전달되는 학번·신분 정보를 복호화</strong>해 교내 학사 Oracle DB와 연동하고, 학생 중복 로그인 방지·10분 미동작 자동 로그아웃, 관리자 허용 IP 제한·라우트별 접근 감사 로그·전 메뉴 엑셀 추출을 구현해 보안 자율점검 통과</td>
              </tr>
              <tr>
                <td><strong>4. 워크넷 OpenAPI 역제안 ·<br/>외부 제휴 · 직무 알리미</strong></td>
                <td>학교 측은 유료 민간 포털 제휴 수준의 화면을 원했으나 공개 워크넷 API만 사용 가능했고, 맞춤 채용 알림이 필요했음</td>
                <td>워크넷 OpenAPI 응답 명세를 전수 대조해 <strong>직접 구현 범위(채용·직업·60여 개 학과 전공 매핑)와 외부 위임 범위를 PPT로 역제안</strong>해 합의하고, 에듀스(AI 자소서)·위포트·토익 할인 파라미터 연동 및 19개 관심 직무 설정 학생 마이페이지로 공고를 자동 모아주는 ‘학생 알리미’ 구축</td>
              </tr>
            </tbody>
          </table>
        `,
      },
      {
        id: "rencu-settlement",
        badge: "02",
        label: "렌쿠(rencu) 다단계 커머스·수당 정산",
        title: "가전 렌탈·일시불 다단계 판매 쇼핑몰의 4단계 직급 승격과 상위 라인별 수수료 분배 시스템",
        meta: "Laravel (PHP) · MariaDB · 다단계 추천·후원 계보 트리 · 직급별 차액/성과금 배분 · 비식별화",
        html: `
          <p class="cs-lead">
            코웨이·환경가전 등 가전제품을 렌탈·일시불로 판매하는 <strong>다단계(네트워크 판매) 판매원 맞춤형 커머스·수당 정산 플랫폼</strong>(<code>2021.07 ~ 2021.10</code> 및 2차 고도화)입니다. 판매원들이 추천·소속 코드로 다단계 상·하위 라인을 이루고 상품을 판매하면, 판매원 본인의 직급(<code>VIP → MVG → LENITH → AVENUEL</code>)과 상위 직급 라인 구성에 따라 건별 판매 수당과 상위 직급 배분 수수료·팀 성과금이 단계별로 정산됩니다.
          </p>

          <figure class="cs-fig">
            <a href="/shots/baraem-rencu-settlement.webp">
              <img src="/shots/baraem-rencu-settlement.webp" alt="렌쿠 다단계 등급별 판매원 실적 및 렌탈·일시불 수수료 집계 화면(테스트 계정)" loading="lazy" />
            </a>
            <figcaption><strong>렌쿠(<code>rencu</code>) 다단계 직급별 산하 인원 실적·수수료 집계 화면 (테스트 계정 · 클릭 시 확대)</strong> — 본인 산하 라인의 직급별 인원, 렌탈/일시불 판매금액, 개인 판매 수수료와 상위 배분 팀 실적을 분리 집계하고 클릭 시 건별 주문서까지 추적합니다.</figcaption>
          </figure>

          <h4 class="cs-h4">다단계 판매·수당 도메인에서 구현하고 해결한 핵심 과제</h4>
          <ul class="cs-list">
            <li><strong>1. 4단계 직급(<code>VIP → MVG → LENITH → AVENUEL</code>) 복합 승격 조건 판정</strong>: 단순 누적 판매 건수 하나가 아니라 <strong>개인 누적 판매 실적 + 직접 모집(<code>Take</code>)한 하위 직급자 수 + 이월되지 않는 당월 유지(<code>Save</code>) 실적 + <code>월 팀 실적 100건 이상 5개월 연속 유지</code></strong> 조건을 함께 계산해 상위 직급 승격 여부와 항목별 미달 사유를 판정했습니다.</li>
            <li><strong>2. 상품 브랜드·렌탈/일시불 × 상·하위 라인 조합별 다단계 수수료 분배</strong>: 브랜드(코웨이 vs 타 가전)와 렌탈 약정·일시불 여부에 따라 총 수수료 재원이 달라지고, 판매원이 어떤 상위 직급 계보(<code>A-L-M-V</code>, <code>A-M-V</code>, <code>L-M-V</code> 등) 아래에 속해 있는지에 따라 <strong>① 판매원 직접 수당(직급별 <code>58% ~ 97%</code>) ② 직계 모집자 배정 프로모션(<code>10%</code>) ③ 중간 상위 직급 차액(오버라이딩) ④ <code>LENITH</code> 산하 팀 100건당 구간 보너스(500만 원 한도) ⑤ 최상위 <code>AVENUEL</code> 산하 전체 팀 총 수수료의 <code>5%</code> 성과금·프로모션</strong>이 주문 건마다 정확히 갈라져 떨어지도록 정산 로직을 구현했습니다.</li>
            <li><strong>3. 다단계 라인 간 실적 노출 버그 차단 (계보 트리 권한 격리)</strong>: 초기에는 소속 그룹 코드만 같으면 하위 직급(<code>VIP</code>) 판매원도 상위 직급자나 본인 직계 산하가 아닌 옆 라인 판매원의 매출·수당까지 볼 수 있던 권한 버그가 있었습니다. 로그인 판매원의 <code>소속코드 → 개인코드</code> 하위 계보 트리와 직급 위계를 함께 필터링해 <strong>본인이 모집·관리하는 하위 라인의 실적과 주문서만 열람</strong>되도록 바로잡고, 실적이 아직 0건인 신규 하위 판매원도 조직도 인원 집계에서 누락되지 않게 쿼리를 분리했습니다.</li>
            <li><strong>4. 수수료 정책표 개정 이력 분리와 원천징수용 주민번호 비식별화</strong>: 운영 중 브랜드별 수수료 정책표와 프로모션 요율이 바뀔 때 이전 달 정산 내역이 소급 변경되지 않도록 적용 시점 기준 요율 테이블을 분리하고, 사업소득 수당 지급용 주민등록번호 뒷자리 암호화·비식별화 작업을 처리했습니다.</li>
          </ul>
        `,
      },
      {
        id: "finecare-ilgada-pm",
        badge: "03",
        label: "파인케어(세무) · 일가다(노무) · PM 12건",
        title: "보듬케어 비즈의 밑바탕이 된 Laravel 세무·노무 ERP와 고객사 PM 겸임 프로젝트들",
        meta: "Laravel (PHP) · 파인케어 · 일가다 · 동아대 발전기금 · 아쿠아리움 아라마루 외",
        html: `
          <p class="cs-lead">
            바램인터렉티브에서 <code>Laravel</code> 기반으로 마이그레이션과 MVC 계층이 잡힌 세무·노무·기부금 관리 시스템을 연달아 구축했던 경험이, 훗날 보듬케어의 프레임워크 없는 생 PHP + 500개 DB 프로시저 레거시를 <code>NestJS + Prisma</code>로 개편하고 보듬케어 비즈를 단독 설계하는 직접적인 토대가 됐습니다.
          </p>

          <figure class="cs-fig">
            <a href="/shots/baraem-aramaru.webp">
              <img src="/shots/baraem-aramaru.webp" alt="아쿠아리움 아라마루 실제 운영 사이트 화면" loading="lazy" />
            </a>
            <figcaption><strong>아쿠아리움 아라마루 (<code>aramaruaquarium.com</code> · 현재 운영 중)</strong> — 고객사 PM 및 프로그램 개발·퍼블리싱을 맡아 구축한 반응형 웹·관리자 서비스입니다.</figcaption>
          </figure>

          <h4 class="cs-h4">주요 수행 프로젝트 (총 12건)</h4>
          <ul class="cs-list">
            <li><strong>ERP프로그램 파인케어 (<code>2021.10 ~ 2021.12</code> · 세무 관리 ERP)</strong>: 원천징수·세무 신고 서식 데이터와 거래처별 기장·신고 일정을 관리하는 웹 ERP를 풀스택으로 개발하며 세무 서식 구조를 처음 코드로 옮겼습니다.</li>
            <li><strong>일가다 (<code>2021.09</code> · 노무 업무 자동화 시스템)</strong>: 근로기준법 기반 시급·급여·수당·근태 산식을 자동 계산하는 노무 관리 시스템을 구축하며 수작업 급여 계산을 로직화하는 경험을 쌓았습니다.</li>
            <li><strong>동아대학교 발전기금 (<code>2022.02</code>)</strong>: 대학 발전기금 모금 약정·납입 이력 및 기부자 예우 등급을 관리하는 백오피스와 웹 서비스를 개발했습니다.</li>
            <li><strong>고객사 PM 겸임 및 기관·기업 구축 7건</strong>: <code>띵크이</code>(2022.03~05, PM·개발), <code>아쿠아리움 아라마루</code>(2022.06, PM·개발), <code>크립토끼</code>(2022.06, PM·개발), <code>알링크</code>(2022.05, PM·개발), <code>티랩</code>(2022.07), <code>창원청년비전센터</code>(2021.05~07), <code>청소기청소</code>(2021.04)를 구축했습니다.</li>
          </ul>
        `,
      },
    ],
  },

  "busan-ibc": {
    kicker: "실무 프로젝트 · 부산인터넷방송국 개발팀 주임 (2019.12 ~ 2021.03 · 1년 4개월 · 총 23건)",
    title: "부산인터넷방송국 — 예약·견적·쇼핑몰 웹/어드민 및 네이티브 안드로이드 앱 23건 구축",
    summary:
      "첫 실무 커리어를 시작한 곳으로, 1년 4개월 동안 숙박 예약·여행 견적·쇼핑몰·장학회 기부금 관리·연구기관 웹 시스템과 네이티브 안드로이드 앱 7건(외주 수탁 유니페이 포함)까지 총 23건을 짧은 주기로 부딪치며 구축했습니다.",
    links: [
      { label: "부산 동의대 IT융합부품연구소 (cidi.re.kr)", href: "https://www.cidi.re.kr" },
    ],
    tabs: [
      {
        id: "web-reservation-erp",
        badge: "01",
        label: "예약·견적·커머스·마이그레이션 (16건)",
        title: "숙박 예약·여행 견적·쇼핑몰·데이터 이관까지 다양한 업종의 운영 시스템을 직접 구축",
        meta: "PHP · Java · MariaDB · 숙박 예약 · 견적 관리 · 데이터 마이그레이션",
        html: `
          <p class="cs-lead">
            매달 새로운 업종의 고객사 요구사항을 받아 DB 테이블 설계부터 사용자 웹, 관리자 백오피스까지 처음부터 끝까지 혼자 또는 소수 인원으로 완성하며 웹 서비스의 전 과정을 몸에 익힌 시기입니다.
          </p>

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <a href="/shots/busan-cidi.webp">
                <img src="/shots/busan-cidi.webp" alt="부산 동의대 IT융합부품연구소 실제 운영 화면" loading="lazy" />
              </a>
              <figcaption><strong>부산 동의대 IT융합부품연구소 (<code>cidi.re.kr</code>)</strong> — 연구소 사업·GS인증 자료·공지 관리 웹 및 어드민 구축.</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/busan-youth.webp">
                <img src="/shots/busan-youth.webp" alt="부산 청년 플랫폼 운영 화면" loading="lazy" />
              </a>
              <figcaption><strong>부산 청년두드림 (<code>busanyouth.net</code> 계열)</strong> — 구형 DB 스키마 분석 및 신규 시스템 데이터 마이그레이션 수행.</figcaption>
            </figure>
          </div>

          <h4 class="cs-h4">대표 구축 도메인</h4>
          <ul class="cs-list">
            <li><strong>예약 · 견적 · 커머스</strong>: <code>여명여행</code>(여행 일정·인원별 견적 산출 관리 프로그램), <code>이화동·캠핑칸</code>(숙박 일자·객실 재고 예약 시스템), <code>자연아 놀자</code>(자체 쇼핑몰 상품·주문·결제 관리)를 개발했습니다.</li>
            <li><strong>기존 시스템 데이터 마이그레이션 및 공공·복지</strong>: <code>부산 청년두드림</code>(구형 DB 스키마 분석 및 신규 시스템 데이터 마이그레이션), <code>양산 정암장학회</code>(장학 기부금·기부자 관리), <code>부산광역시 노동자종합복지관</code>, <code>부산 수영구 지역자활센터</code>, <code>김해 메이커 팩토리</code>, <code>부산 범일 의류제조지원센터</code> 등을 구축했습니다.</li>
          </ul>
        `,
      },
      {
        id: "native-android-apps",
        badge: "02",
        label: "네이티브 안드로이드 앱 · 통신 API (7건)",
        title: "웹 백엔드와 맞물리는 네이티브 안드로이드 앱 7건 및 결제·통신 API 개발",
        meta: "Java · Android SDK · REST 통신 API · Google Play 배포",
        html: `
          <p class="cs-lead">
            웹 서버만 만든 것이 아니라 서버 API와 직접 통신하는 네이티브 안드로이드 클라이언트 앱 7건을 함께 개발·배포하며, 모바일 환경의 인증·네트워크 예외·하위 호환성을 직접 겪었습니다.
          </p>

          <figure class="cs-fig">
            <a href="/shots/busan-koceti.webp">
              <img src="/shots/busan-koceti.webp" alt="전북 건설기계부품연구원(현 한국건설기계연구원) 실제 운영 화면" loading="lazy" />
            </a>
            <figcaption><strong>전북 건설기계부품연구원(現 한국건설기계연구원 · <code>koceti.re.kr</code>)</strong> — 웹 백엔드·관리자 시스템과 Google Play 배포용 네이티브 안드로이드 앱을 함께 개발했습니다.</figcaption>
          </figure>

          <h4 class="cs-h4">수행한 안드로이드 앱 프로젝트</h4>
          <ul class="cs-list">
            <li><strong>유니페이 (뉴스타트블록체인 외주 수탁 · <code>2020.04 ~ 2020.07</code>)</strong>: 네이티브 안드로이드 앱과 서버 간 결제·통신 API 연동 모듈을 개발하고 유지보수했습니다.</li>
            <li><strong>대학 · 연구기관 모바일 앱 배포</strong>: <code>전북 건설기계부품연구원</code>(2020.11, 웹+안드로이드 앱 Google Play 출시), <code>부산외국어대학교 디지털스토리</code>(2020.12, 웹+안드로이드 앱 Google Play 출시)를 개발했습니다.</li>
            <li><strong>여행 · 기업 서비스 앱</strong>: <code>여명여행</code>(2021.01~03, 여행 견적 연동 안드로이드 앱), <code>프렌즈코퍼레이션</code>(2020.09), <code>부산 이글스</code>(2020.07), <code>국제교류재단 라이프인 부산</code>(2019.12)의 웹 백엔드와 안드로이드 앱을 함께 구축했습니다.</li>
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
        <button type="button" class="case-close-btn" data-case-close aria-label="상세 창 닫기">
          <span aria-hidden="true">✕</span> 닫기
        </button>
      </header>

      <div class="case-body" id="case-dialog-scroller">
        <p class="case-summary" id="case-dialog-summary"></p>
        <div class="case-ext-links" id="case-dialog-links"></div>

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
  const tabsEl = overlay.querySelector("#case-dialog-tabs");
  const panelTitleEl = overlay.querySelector("#case-panel-title");
  const panelMetaEl = overlay.querySelector("#case-panel-meta");
  const panelContentEl = overlay.querySelector("#case-panel-content");
  const prevBtn = overlay.querySelector("#case-prev-btn");
  const nextBtn = overlay.querySelector("#case-next-btn");

  let activeProjectKey = null;
  let lastTriggerEl = null;

  overlay.addEventListener("wheel", (e) => e.stopPropagation(), { passive: true });
  overlay.addEventListener("touchmove", (e) => e.stopPropagation(), { passive: true });

  function renderTab(index, scrollTopReset = true) {
    const study = CASE_STUDIES[activeProjectKey];
    if (!study) return;
    const safeIdx = Math.max(0, Math.min(study.tabs.length - 1, index));
    const tab = study.tabs[safeIdx];

    tabsEl.querySelectorAll(".case-tab-btn").forEach((btn, idx) => {
      const selected = idx === safeIdx;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", String(selected));
    });

    panelTitleEl.textContent = tab.title;
    panelMetaEl.textContent = tab.meta || "";
    panelContentEl.innerHTML = tab.html;

    const prevTab = study.tabs[safeIdx - 1];
    const nextTab = study.tabs[safeIdx + 1];

    if (prevTab) {
      prevBtn.hidden = false;
      prevBtn.textContent = `← 이전: ${prevTab.label}`;
      prevBtn.onclick = () => renderTab(safeIdx - 1, true);
    } else {
      prevBtn.hidden = true;
    }

    if (nextTab) {
      nextBtn.hidden = false;
      nextBtn.textContent = `다음: ${nextTab.label} →`;
      nextBtn.onclick = () => renderTab(safeIdx + 1, true);
    } else {
      nextBtn.hidden = true;
    }

    if (scrollTopReset) {
      scroller.scrollTop = 0;
    }

    const nextHash = `#case-${activeProjectKey}:${tab.id}`;
    if (window.location.hash !== nextHash) {
      history.replaceState(null, "", nextHash);
    }
  }

  function openCase(projectKey, tabId = null, triggerEl = null) {
    const study = CASE_STUDIES[projectKey];
    if (!study) return;

    if (triggerEl) {
      lastTriggerEl = triggerEl;
    }
    activeProjectKey = projectKey;

    kickerEl.textContent = study.kicker;
    titleEl.textContent = study.title;
    summaryEl.textContent = study.summary;

    linksEl.innerHTML = (study.links || [])
      .map(
        (link) =>
          `<a class="case-ext-link" href="${link.href}" target="_blank" rel="noopener">${link.label} ↗</a>`
      )
      .join("");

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
        renderTab(Number(btn.dataset.tabIdx), true);
      });
    });

    const initialIdx = tabId
      ? Math.max(
          0,
          study.tabs.findIndex((t) => t.id === tabId)
        )
      : 0;

    overlay.removeAttribute("hidden");
    document.body.classList.add("case-modal-open");
    renderTab(initialIdx, true);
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
