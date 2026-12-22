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
    kicker: "자체 서비스 개발 · 1인 기획 · 데이터 모델링 · 풀스택 구축 및 예비창업패키지 발표 심사 (2025.12 ~ 진행 중)",
    title: "Papyrus — 사건·국가·인물·조직을 시간과 관계로 엮은 아카이브",
    summary:
      "국가·사건·인물·조직을 외래키(ID)로 연결해 지도·3D 흐름도·가계도·인간관계·인과도로 풀어내고, 원문 초안의 DB 연결과 보안을 서버 코드로 통제한 핵심 설계 요약입니다.",
    links: [
      { label: "파피루스 7p 포트폴리오 PDF", href: "/docs/taeyoung-papyrus-portfolio.pdf" },
    ],
    tabs: [
      {
        id: "country-globe",
        badge: "01",
        label: "연도별 정세 지도 · 3D 지구본",
        title: "연도를 고르면 당시 각국 정상·전쟁·동맹과 발생 사건을 한 화면에 펼치는 지도·지구본",
        meta: "Java 21 · Spring Boot · JPA · MySQL 기간 복합 인덱스 · Leaflet · Three.js",
        html: `
          <p class="cs-lead">
            국가별 문서를 따로 열지 않고도 선택한 해의 각국 원수·전쟁(적색)·동맹(청색) 관계선과 <strong>그해 각국의 동시 통치·교전 비교표</strong>를 한눈에 대조하는 진입 화면입니다.
          </p>

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <div class="cs-video-wrap">
                <video autoplay loop muted playsinline preload="metadata" poster="/shots/papyrus-globe.webp">
                  <source src="/shots/papyrus-globe-loop.webm" type="video/webm" />
                  <source src="/shots/papyrus-globe-loop.mp4" type="video/mp4" />
                </video>
              </div>
              <figcaption><strong>시대별 3D 지구본 (실제 동작)</strong> — 선택 연도 구간의 국가별 사건 기둥과 지역 간 연결선 표시</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-reign-compare.webp">
                <img src="/shots/papyrus-reign-compare.webp" alt="1918년 수장 지도 및 하단 16개국 동시 통치·교전·동맹 비교표 화면" loading="lazy" />
              </a>
              <figcaption><strong>수장 지도와 동시 통치 비교표 (클릭 시 확대)</strong> — 선택한 해 각국 수장·재임 연차·교전·동맹 한눈에 대조</figcaption>
            </figure>
          </div>

          ${PAPYRUS_ERD_SVG}

          <div class="cs-point-grid">
            <div class="cs-point-card">
              <span class="cs-point-kicker">01 · 시대별 동명 국가 구분</span>
              <div class="cs-point-title">존속 기간(시작~종료 연도) 분리 모델</div>
              <p class="cs-point-desc">1950년 ‘러시아(소련)’와 2024년 ‘러시아 연방’이 섞이지 않도록 국가를 존속 기간 엔티티로 분리해 선택 연도에 실제 존재했던 국가·정상만 올렸습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">02 · 헌정 · 영토 연속성</span>
              <div class="cs-point-title">국가 교체 vs 정권 교체 · 영토 이동 분리</div>
              <p class="cs-point-desc">원수 대수를 이어 셀 정권 교체와 국가 교체를 구분하고, 중화민국처럼 관할 영토가 대륙→대만으로 옮겨진 나라는 영토 연결 테이블에 기간을 달아 대수를 유지했습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">03 · 미입력 위경도 보완</span>
              <div class="cs-point-title">3단계 좌표 폴백으로 지도 누락 방지</div>
              <p class="cs-point-desc">세부 도시 좌표를 아직 넣지 못한 사건이 화면에서 빠지지 않도록 <code>당시 국가 수도 → 현대국가 중심 → 소속 상위 사건 좌표</code> 순으로 자동 보완했습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">04 · 수도 한 점 겹침 해결</span>
              <div class="cs-point-title">난수 대신 고정 각도(<code>137.5°</code>) 나선 분산</div>
              <p class="cs-point-desc">수도에 몰린 사건 기둥 수십 개가 포개지는 문제를 풀되, 새로고침마다 위치가 바뀌지 않도록 순번 기반 고정 각도 나선 간격으로 펼쳤습니다.</p>
            </div>
          </div>

          <pre class="cs-code"><code>// chrono-globe.lib.ts — 좌표 3단계 보완 후 같은 수도에 몰린 사건 기둥을 고정 각도 나선으로 분산
const baseCoord = exactCityCoord(ev) ?? historicalCapitalCoord(ev) ?? modernCountryCoord(ev) ?? parentCoord(ev);
const idx = sameLocationCounter.get(coordKey) ?? 0;
const angle = idx * GOLDEN_ANGLE_RAD, radius = idx === 0 ? 0 : BASE_SPREAD_DEG * Math.sqrt(idx); // 137.508° 고정</code></pre>
        `,
      },
      {
        id: "country-archive",
        badge: "02",
        label: "국가 통합 아카이브 (통치·영토·조약)",
        title: "통치·내각·정당·영토 변천·과거국가 계보·조약·경제를 하나로 묶은 국가 상세 설계",
        meta: "Spring Boot 병렬 조회(CompletableFuture) · React Router Layout Route · 13개 하위 도메인",
        html: `
          <p class="cs-lead">
            현대 국가(74개)와 과거 국가(436개)의 <strong>정부·내각·정당부터 영토 변천·지리·조약·경제</strong>까지 13개 하위 탭을 하나의 상세 화면 안에서 깜빡임 없이 탐색합니다.
          </p>

          <div class="cs-grid-3">
            <figure class="cs-fig">
              <a href="/shots/papyrus-government-era.webp">
                <img src="/shots/papyrus-government-era.webp" alt="트럼프 2기 행정부부터 20세기 내각까지 이어지는 정부·내각·부처 화면" loading="lazy" />
              </a>
              <figcaption><strong>정부 · 내각 · 중앙부처</strong> — 행정부별 재임 막대·각료·여당·사건 연결</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-party-detail.webp">
                <img src="/shots/papyrus-party-detail.webp" alt="정당 스펙트럼 및 선거·내각·계보 연결 화면" loading="lazy" />
              </a>
              <figcaption><strong>정당 · 정치 세력 계보</strong> — 이념·존속 기간·개명 vs 합당/분당 분리</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-treaties.webp">
                <img src="/shots/papyrus-treaties.webp" alt="조약 및 국제협약 원장 표(당사국·효력·세부 조항·연결 사건)" loading="lazy" />
              </a>
              <figcaption><strong>조약 · 국제협약 원장</strong> — 체결 당사국·발효/파기·조항·근거 사건 연결</figcaption>
            </figure>
          </div>

          ${PAPYRUS_COUNTRY_ARCH_SVG}

          <div class="cs-point-grid">
            <div class="cs-point-card">
              <span class="cs-point-kicker">01 · 화면 전환 최적화</span>
              <div class="cs-point-title"><code>Layout Route</code> 고정으로 탭 전환 깜빡임 제거</div>
              <p class="cs-point-desc">13개 탭을 옮길 때마다 화면 전체가 다시 마운트되던 문제를 고쳐, 좌측 국가 목록과 상단 탭바는 고정하고 아래 탭 본문만 교체되게 분리했습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">02 · 라우팅 정합성</span>
              <div class="cs-point-title">현대·과거국가 <code>O(1)</code> 인덱스와 전용 탭 정리</div>
              <p class="cs-point-desc">과거 국가 URL로 현대 전용 탭(경제통계 등)에 진입하면 빈 화면 대신 개요로 정리하되, 양쪽 공통인 <code>조약</code> 탭 딥링크는 유지되게 분기했습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">03 · 사전 도메인 설계</span>
              <div class="cs-point-title">단순 컬럼·JSON 대신 당명 변경 vs 합당 분리</div>
              <p class="cs-point-desc">설계 검토 문서로 컬럼·JSON 추가의 이력 조회 한계를 먼저 걸러내고, 법적 동일 정당의 개명(<code>Alias</code>)과 합당·분당(<code>Transition</code>)을 분리했습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">04 · 대량 조회 방어</span>
              <div class="cs-point-title">역방향 <code>60건</code> 상한 병렬 조회 &amp; 통합 검색(<code>Cmd+K</code>)</div>
              <p class="cs-point-desc">사건·인물·기업·부대·조약이 수백 건씩 달리는 국가는 기본 <code>60건</code> 상한과 전체 건수(<code>totals</code>)를 병렬 조회로 분리하고 전역 빠른 이동을 붙였습니다.</p>
            </div>
          </div>
        `,
      },
      {
        id: "event-domain",
        badge: "03",
        label: "사건 상세 (역할·당시 정상·전력·영토)",
        title: "상위 흐름 위치·참여국 역할·당시 정상 비교·전력 그래프·영토 이전으로 구조화한 사건 도메인",
        meta: "역할별 당사국 · 재임 기간 교차 조회 · 사료 관측 수치 집계 · 영토 이전 양방향 귀속",
        html: `
          <p class="cs-lead">
            과거 전쟁·외교 조약부터 현대 국제 분쟁·반도체 이슈까지 긴 줄글 대신 <strong>참여 역할, 그 시점 각국 정상, 양측 전력·손실률, 영토 이전</strong>으로 쪼개 비교합니다.
          </p>

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <a href="/shots/papyrus-event-actors.webp">
                <img src="/shots/papyrus-event-actors.webp" alt="2025 이란-이스라엘 12일 전쟁 참여국 역할 및 당시 수장 비교 화면" loading="lazy" />
              </a>
              <figcaption><strong>참여국 역할 분리와 당시 수장 비교</strong> — <code>주도·중재·관찰·피해</code> 역할과 참여국 5곳의 당시 정상 동시 비교</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-event-wardecl.webp">
                <img src="/shots/papyrus-event-wardecl.webp" alt="동부전선 상위 흐름 띠 및 개전·참전 원장 화면" loading="lazy" />
              </a>
              <figcaption><strong>상위 흐름 띠와 개전·참전 원장</strong> — <code>연대기 11건 중 5번째</code> 위치 표시 및 기습·선전포고·동맹 참전 구분</figcaption>
            </figure>
          </div>

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <a href="/shots/papyrus-evidence.webp">
                <img src="/shots/papyrus-evidence.webp" alt="양측 진영 동원 병력 및 손실률 나비형 비교 그래프" loading="lazy" />
              </a>
              <figcaption><strong>양측 전력·손실률 나비형 그래프</strong> — 우세 배수(<code>2.2배·4.2배</code>) 자동 계산과 사료 추정 범위 시각화</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-events-modern.webp">
                <img src="/shots/papyrus-events-modern.webp" alt="21세기 현대 외교·경제·반도체 사건 목록 화면" loading="lazy" />
              </a>
              <figcaption><strong>현대 외교·경제·기술 사건 확장</strong> — 정상회담·반도체 팹·금리 이슈까지 동일한 관계형 구조로 탐색</figcaption>
            </figure>
          </div>

          <div class="cs-point-grid">
            <div class="cs-point-card">
              <span class="cs-point-kicker">01 · 맥락 &amp; 시간순 정렬</span>
              <div class="cs-point-title">상위 흐름 띠 추가와 하위 전개 역순 버그 해결</div>
              <p class="cs-point-desc">단일 전투 상단에 상위 전쟁 내 현재 위치(앞·뒤 이동)를 표시하고, 최신순 전체 목록과 분리해 묶음 안 세부 전개는 항상 시간순으로 읽히게 고쳤습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">02 · 동시대 교차 조회</span>
              <div class="cs-point-title">참여국 역할 분리 및 당시 각국 정상 동시 비교</div>
              <p class="cs-point-desc">당사국을 <code>주도·피해·중재·참관</code>으로 나누고 사건 시점과 각국 원수 재임 기간을 교차 조회해 참여국 정상을 한 화면에 나란히 띄웠습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">03 · 집계 누락 수정</span>
              <div class="cs-point-title">전력 비교 그래프와 상위 조망 <code>0건</code> 버그 수정</div>
              <p class="cs-point-desc">상위 묶음 조망 API가 사건 직접 수치만 읽고 실제 수치가 달린 <code>진영·참여국 귀속</code> 관측값을 빠뜨리던 문제를 찾아 하위 진영까지 합산되게 바로잡았습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">04 · 도메인 연결 확장</span>
              <div class="cs-point-title">영토 할양 테이블 분리 및 기업·무기·사료 연결</div>
              <p class="cs-point-desc">자유 메모에 흩어지던 영토 할양·분할을 별도 테이블로 떼어 국가 <code>영토 변천·조약</code> 탭과 묶고, 현대 사건의 기업·군부대·1차 사료 근거까지 연결했습니다.</p>
            </div>
          </div>
        `,
      },
      {
        id: "flow-3d",
        badge: "04",
        label: "3D 시공간 전투 흐름 · 인과 관계도",
        title: "수백 개 세부 사건의 시공간 전투 흐름(3D↔지도↔연표)과 3층 인과 관계도 · JPA 묶음 조회",
        meta: "Three.js 시공간 큐브 · 2D/3D 인과 마인드맵 · Spring Data JPA IN 배치 조회",
        html: `
          <p class="cs-lead">
            같은 지역을 여러 번 오가는 전투와 100여 개 하위 사건의 원인→결과 사슬이 평면에서 엉키는 문제를 <strong>수직 시간축 큐브와 3층 입체 공간</strong>으로 풀어냈습니다.
          </p>

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <div class="cs-video-wrap">
                <video autoplay loop muted playsinline preload="metadata" poster="/shots/papyrus-spacetime-cube.webp">
                  <source src="/shots/papyrus-spacetime-loop.webm" type="video/webm" />
                  <source src="/shots/papyrus-spacetime-loop.mp4" type="video/mp4" />
                </video>
              </div>
              <figcaption><strong>지도·시간축 3D 전투 흐름도 (실제 동작)</strong> — 한 공간에서 <code>[입체 3D ↔ 위(2D 지도) ↔ 옆(연표)]</code> 시점 전환</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-mindmap-3d.webp">
                <img src="/shots/papyrus-mindmap-3d.webp" alt="3층 입체 사건 인과 관계도 화면" loading="lazy" />
              </a>
              <figcaption><strong>3층 입체 인과 관계도 (클릭 시 확대)</strong> — 바닥(소속 계층) · 공중 곡선(원인→결과) · 상단(공통 인물·국가) 분리</figcaption>
            </figure>
          </div>

          <div class="cs-point-grid">
            <div class="cs-point-card">
              <span class="cs-point-kicker">01 · 3D 시공간 큐브</span>
              <div class="cs-point-title">바닥 지도 + 수직 시간축으로 왕복 교전 분리</div>
              <p class="cs-point-desc">바닥 위경도(<code>X, Z</code>) 위에 발생 시점 높이(<code>Y</code>, BC 음수 변환·장기 작전 기둥)로 전투를 쌓고 카메라 투영만으로 지도·입체·연표를 오가게 구현했습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">02 · 대형 목록 압축</span>
              <div class="cs-point-title">하위 100+건 시기 묶음 접기와 소속 트리 고정</div>
              <p class="cs-point-desc">프랑스 혁명(108건) 같은 대형 이슈는 시기 묶음까지만 기본 펼침으로 줄이고 반복 날짜를 생략했으며, 인과선 없는 사건이 흩어지지 않게 소속 트리를 고정했습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">03 · 인과선 겹침 해결</span>
              <div class="cs-point-title"><code>‘연결만’</code> 필터와 3층 공간 분리 · 최단 경로</div>
              <p class="cs-point-desc">마디 축소와 중앙 선 관통을 막기 위해 인과 연결 경로만 남기는 모드(접힌 가지 <code>×N</code> 배지)와 3층 높이 분리, 두 사건 간 최단 인과 추적을 구현했습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">04 · JPA N+1 · 행 중복 방지</span>
              <div class="cs-point-title">단건 <code>Fetch Join</code> + 다중 컬렉션 <code>IN</code> 배치 분리</div>
              <p class="cs-point-desc">하위 사건·참여국·인물·인과선을 한 쿼리로 조인할 때 생기는 <code>MultipleBagFetchException</code>과 행 폭발을 <code>default_batch_fetch_size</code> 묶음 조회로 막았습니다.</p>
            </div>
          </div>
        `,
      },
      {
        id: "genealogy",
        badge: "05",
        label: "인물 가계도·촌수와 인간관계 조정",
        title: "다중 혼인·입양 가계도와 촌수 계산부터, 4축(-2~+2)·시기별 인간관계 조정과 생애 궤적까지",
        meta: "세대 너비 재귀 계산 · 복합 촌수 합성 · 4축/시기별 인간관계 · 단일 MySQL IN 조회",
        html: `
          <p class="cs-lead">
            혈연·입양 가계도와 호칭·촌수 자동 계산뿐 아니라, 혈연 밖 인간관계의 <strong>친밀·신뢰·권력·격식(<code>-2~+2</code>)과 시기별 변화</strong>를 직접 조정하고 생애 이동·동시대 인물을 비교합니다.
          </p>

          <div class="cs-grid-2">
            <figure class="cs-fig">
              <a href="/shots/papyrus-human-relations.webp">
                <img src="/shots/papyrus-human-relations.webp" alt="현대 인물 상세 및 인간관계 등록(일반/스승-제자, 친밀도 -2~+2, 신뢰·권력 비대칭 분리, 태그·근거 사건) 화면" loading="lazy" />
              </a>
              <figcaption><strong>현대 인물 &amp; 인간관계 다축 조정 UI</strong> — 스승/일반 구분, 쌍방·단방향 시점, 친밀도(<code>-2~+2</code>)와 신뢰·권력 비대칭 분리, 근거 연보 연결</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-genealogy-multi.webp">
                <img src="/shots/papyrus-genealogy-multi.webp" alt="다중 배우자 및 입양 가계도 화면" loading="lazy" />
              </a>
              <figcaption><strong>다중 배우자·입양 가계도와 복합 촌수</strong> — 배우자별 분기선(♥), 입양 점선, ‘아들 · 1촌’, ‘손자 · 양손자 · 2촌’ 자동 계산</figcaption>
            </figure>
          </div>

          ${PAPYRUS_PERSON_REL_SVG}

          <div class="cs-point-grid">
            <div class="cs-point-card">
              <span class="cs-point-kicker">01 · 직접 계산한 가계도 좌표</span>
              <div class="cs-point-title">다중 배우자 폭 합산과 중복 조상 순환 차단</div>
              <p class="cs-point-desc"><code>부모 1쌍</code>만 가정하는 기성 트리 대신 손자녀 세대 폭을 재귀 합산해 분기선·카드 축을 맞추고, 친족 혼인 중복 조상은 <code>visited</code>로 끊어 양쪽 강조로 풀었습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">02 · 복합 촌수 &amp; 단일 DB</span>
              <div class="cs-point-title">혈연·입양 동시 촌수와 세대 단위 <code>IN</code> 조회</div>
              <p class="cs-point-desc">직계·방계·인척·입양 계보를 합성해 <code>‘손자 · 양손자 · 2촌’</code>을 함께 표시하고, 별도 그래프 DB 대신 세대 단위 <code>WHERE person_id IN (...)</code>(최대 6회)으로 읽습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">03 · 4축 · 시기별 인간관계</span>
              <div class="cs-point-title"><code>친밀·신뢰·권력·격식</code> 분리와 동지→정적 변화</div>
              <p class="cs-point-desc"><em>“우호적이지만 신뢰하지 않는 동맹”</em>이나 권력 비대칭을 4개 축(<code>-2~+2</code>)과 쌍방/단방향 시점으로 구분하고, 시기별 관계 변화(<code>RelationshipPhase</code>)와 계기 사건을 남깁니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">04 · 중첩 등록 &amp; 입체 생애</span>
              <div class="cs-point-title">미등록 상대 즉시 생성 연결과 생애 지도·동시대 비교</div>
              <p class="cs-point-desc">AI 인간관계 후보의 친밀도를 점 클릭으로 조정하고 미등록 인물은 중첩 모달로 즉시 생성해 잇고, 생애 이동 지도·전임/후임 계승·동시대 인물 비교로 연결했습니다.</p>
            </div>
          </div>
        `,
      },
      {
        id: "ai-system",
        badge: "06",
        label: "입력 보조 AI · 서버 검증과 보안 기준",
        title: "원문 초안의 서버 외래키 검증·빈 칸 보호, DB 트랜잭션 분리·한도 우회, 그리고 AI 보안 기준",
        meta: "Spring Boot 외래키 검증 · 동적 응답 스키마 · @Transactional 분리 · 모델 자동 우회 · Fail-Closed 보안",
        html: `
          <p class="cs-lead">
            수십 개 연결 수작업은 AI 초안으로 줄이되, <strong>동명이인 오연결·기존 글 덮어쓰기·DB 커넥션 점유·민감정보 유출</strong>은 프롬프트가 아닌 서버 코드로 통제합니다.
          </p>

          <div class="cs-grid-3">
            <figure class="cs-fig">
              <a href="/shots/papyrus-event-form.webp">
                <img src="/shots/papyrus-event-form.webp" alt="AI 초안 반영 및 미등록 인물·조직·근거 확인 배너 화면" loading="lazy" />
              </a>
              <figcaption><strong>서버 검증 &amp; 보류 배너</strong> — 정본 일치 항목만 연결, 애매한 항목은 상단 보류</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-gap-fill.webp">
                <img src="/shots/papyrus-gap-fill.webp" alt="비어 있는 칸만 요청해 채우는 빈 칸 채우기 화면" loading="lazy" />
              </a>
              <figcaption><strong>빈 칸 동적 스키마 보호</strong> — 이미 작성된 칸은 요청 키에서 제외해 덮어쓰기 차단</figcaption>
            </figure>
            <figure class="cs-fig">
              <a href="/shots/papyrus-causal-ai.webp">
                <img src="/shots/papyrus-causal-ai.webp" alt="SQL 후보(E1~E60) 제한 원인 사건 추천 화면" loading="lazy" />
              </a>
              <figcaption><strong>실존 후보(<code>E1~E60</code>) 제한</strong> — 없는 사건 창작 차단, SQL 인접 후보 번호만 선택</figcaption>
            </figure>
          </div>

          <div class="cs-point-grid">
            <div class="cs-point-card">
              <span class="cs-point-kicker">01 · 외래키 3중 검증</span>
              <div class="cs-point-title">동명이인·부자(<code>Jr.</code>)·동명 국가·창작 사건 차단</div>
              <p class="cs-point-desc">3글자 이하 자모 유사 제외(<code>김민수≠김민주</code>)·세대 접미어 분리(<code>트럼프≠트럼프 Jr.</code>), 국가 존속연도 대조, 실존 사건(<code>E1~E60</code>) 제한 후 애매하면 보류합니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">02 · 스키마 · 도메인 격리</span>
              <div class="cs-point-title">빈 칸(<code>null</code>) 동적 스키마 조립과 군부대 분리</div>
              <p class="cs-point-desc">작성된 칸은 요청 스키마에서 빼 기존 글을 보호하고, 정수 연도 잘림(<code>YYYY-MM-DD</code> 전환)과 일반 조직에 섞이던 정규 군부대(<code>MilitaryUnit</code>)를 분리했습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">03 · 커넥션 보호 &amp; 한도 우회</span>
              <div class="cs-point-title"><code>@Transactional</code> 밖 호출과 장애별 자동 모델 전환</div>
              <p class="cs-point-desc"><code>10~25초</code> 외부 호출을 트랜잭션 밖으로 빼 <code>HikariCP</code> 고갈을 막고, 일일 소진(<code>60분</code>)·분당 혼잡(<code>90초</code>)·절단 응답(<code>5분</code>)별로 대체 모델에 우회합니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">04 · 코딩 AI 통제 &amp; 보안</span>
              <div class="cs-point-title">기본 차단(<code>Fail-Closed</code>) 인증·민감정보 필터·경로 분리</div>
              <p class="cs-point-desc">사전 설계·<code>Flyway</code> 순서·공용 모달·<code>JUnit 5</code> 검증 규칙을 두고, 토큰 단축(<code>30일→15분</code>), AI 전송 전 민감정보 마스킹, 조회/편집·AI API 경로 분리를 적용 중입니다.</p>
            </div>
          </div>

          <pre class="cs-code"><code>// AiEventGapFillService.java — 외부 AI 대기(10~25초) 중 DB 커넥션 점유를 막고, 비어 있는(null) 칸만 요청 스키마로 조립
EventSnapshot cur = eventQueryService.readSnapshot(eventId); // 짧은 readOnly 조회 후 커넥션 즉시 반납
cur.emptyFieldsOnly().forEach(f -&gt; props.put(f.key(), f.isDate() ? SchemaNode.nullableString("YYYY-MM-DD") : f.schema()));
return validator.verify(geminiClient.generateOutsideTx(prompt, props));</code></pre>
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
    title: "바램인터렉티브 — 대학 취업지원 포털 · 다단계 수당 정산 쇼핑몰 · 바우처 노무·세무 ERP",
    summary:
      "Laravel(PHP) 기반으로 대학 취업지원 포털(동아대), 다단계 직급·수당 분배 쇼핑몰(렌쿠), 사회서비스 바우처 법정제수당 시뮬레이션(일가다)·세무 ERP(파인케어) 등 12건을 구축하고 주요 5건은 PM을 겸임했습니다.",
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
        label: "일가다(바우처 급여·법정수당 정산) · 파인케어",
        title: "사회서비스 바우처 원장 기반 법정제수당 시뮬레이션(일가다)과 세무 기장 ERP(파인케어)",
        meta: "Laravel (PHP) · MariaDB · 42개 급여 조건 & 73개 산식 명세 · 바우처 원장 파싱 · 노무 자문사 검증",
        html: `
          <p class="cs-lead">
            장애인활동지원 등 사회서비스 바우처 원장과 근로기준법 수당 규정이 얽힌 <strong>42개 입력 조건·73개 산식을 노무 자문사와 명세서 단위로 교차 검증해 구현한 정산 시스템</strong>으로, 이후 보듬케어 공단 청구와 보듬케어 비즈를 설계하는 직접적인 밑바탕이 됐습니다.
          </p>

          ${BARAEM_ILGADA_SVG}

          <div class="cs-point-grid">
            <div class="cs-point-card">
              <span class="cs-point-kicker">01 · 원장 양식 호환 &amp; 재원별 일수</span>
              <div class="cs-point-title">바우처 구·신규 원장 파싱과 국비·지방비 중복 일수 처리</div>
              <p class="cs-point-desc">단말기 개편으로 컬럼이 바뀐 구·신규 바우처 원장을 함께 지원하고, 같은 날 국비와 시도·시군구비 서비스를 병행 제공했을 때 총일수 중복은 빼되 지방비 일수가 <code>0일</code>로 묻히지 않도록 우선순위 포섭 규칙과 과오반납 차감을 구현했습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">02 · 교차 시간대 절단</span>
              <div class="cs-point-title">자정을 넘기는 휴일·평일 야간(<code>22~06시</code>) 구간 분리</div>
              <p class="cs-point-desc"><code>휴일 21시 ~ 익일 평일 04시</code>처럼 날짜 경계를 넘는 근무에서 가산금이 중복·누락되지 않도록 시작~종료 시각에서 야간(<code>0.5배</code>)·휴일(<code>1.5배</code>)·휴일연장(<code>8시간 초과</code>) 구간을 잘라 합산하고 월·연도 경계 주 40시간 예외 기준을 정립했습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">03 · 법정제수당 차액 &amp; 공휴일 4분기</span>
              <div class="cs-point-title">바우처 지급합계 vs 근로기준법 시뮬레이션 · 사업주 수지</div>
              <p class="cs-point-desc">유급휴일 근무계획표와 실근무를 대조한 4가지 분기(<code>근무↔미근무</code>), 주휴(<code>주5/6일·60/65시간</code>), 1년 미만/이상 연차를 반영해 바우처 단가 대비 법정제수당 차액과 4대보험·갑근세·퇴직적립금 차감 후 기관 수익을 한 번에 산출했습니다.</p>
            </div>
            <div class="cs-point-card">
              <span class="cs-point-kicker">04 · 연쇄 영향도 명세 · 세무 ERP · PM</span>
              <div class="cs-point-title">42개 조건 영향도 사전 확정 · 파인케어 외 12건 완수</div>
              <p class="cs-point-desc">옵션 하나가 기본급부터 차인지급액까지 미치는 연쇄 영향 항목과 반올림 시점을 자문사와 표로 먼저 확정한 뒤 개발했으며, 원천징수·기장 세무 ERP(<code>파인케어</code>), <code>동아대 발전기금</code>, <code>아쿠아리움 아라마루</code>(PM·개발) 등 12건을 구축했습니다.</p>
            </div>
          </div>

          <figure class="cs-fig">
            <a href="/shots/baraem-aramaru.webp">
              <img src="/shots/baraem-aramaru.webp" alt="아쿠아리움 아라마루 실제 운영 사이트 화면" loading="lazy" />
            </a>
            <figcaption><strong>아쿠아리움 아라마루 (<code>aramaruaquarium.com</code> · 현재 운영 중)</strong> — 바램인터렉티브 재직 중 고객사 PM 및 프로그램 개발·퍼블리싱을 맡아 구축한 웹·관리자 서비스</figcaption>
          </figure>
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

  const LEGACY_TAB_ALIASES = {
    mindmap: "flow-3d",
    spacetime: "flow-3d",
    "ai-matching": "ai-system",
    "ai-governance": "ai-system",
  };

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

    panelTitleEl.textContent = tab.title;
    panelMetaEl.textContent = tab.meta || "";
    panelContentEl.innerHTML = tab.html;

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

    const links = study.links || [];
    linksEl.hidden = links.length === 0;
    linksEl.innerHTML = links
      .map(
        (link) =>
          `<a class="case-ext-link" href="${link.href}" target="_blank" rel="noopener">${link.label} ↗</a>`
      )
      .join("");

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
