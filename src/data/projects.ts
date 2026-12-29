export interface ProjectImage {
  path: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface AcademicProject {
  slug: string;
  name: string;
  year: string;
  status: string;
  description: string;
  stack: string[];
  plannedStack?: boolean;
  designOnly?: boolean;
  team?: string;
  contribution?: string;
  flow?: string[];
  problem: string;
  implementation: string[];
  verification?: string;
  next?: string;
  repository?: string;
  image?: ProjectImage;
  designDiagram?: { parent: string; relationship: string; child: string };
}

// 공개를 검토한 학부 프로젝트만 추가합니다. 이 목록에서 카드와 상세 경로를 함께 생성합니다.
export const academicProjects: AcademicProject[] = [
  {
    slug: 'clockwork-village',
    name: 'Clockwork Village',
    year: '2026',
    status: '컴퓨터 그래픽스 · 개인 프로젝트',
    description: '멈춰버린 기계 마을의 장치를 복구하는 3D 퍼즐 어드벤처 게임입니다.',
    stack: ['C++17', 'OpenGL', 'GLSL', 'GLUT'],
    problem: '컴퓨터 그래픽스 수업에서 배운 모델링, 변환, 조명 및 텍스처 기법을 활용해 탐색하고 상호작용할 수 있는 3D 마을을 구현하는 프로젝트였습니다.',
    implementation: [
      '계층적 모델링과 이동·회전 변환으로 풍차, 수문, 기어, 도개교 등의 기계 장치를 구성했습니다.',
      '카메라 제어와 입력 처리로 플레이어가 마을을 탐색하고 장치를 복구할 수 있도록 구현했습니다.',
      'Phong Shading, Shadow Mapping, 텍스처 매핑을 적용해 3D 공간을 표현했습니다.',
    ],
    verification: '최종 프로젝트 보고서에 장치의 동력이 복구되고 도개교가 열리는 실제 실행 결과를 기록했습니다.',
  },
  {
    slug: 'safe-home',
    name: 'SAFE-HOME',
    year: '2026',
    status: '우왕톤 · 팀 프로젝트',
    team: 'CJB.zip',
    contribution: '팀원들과 역할을 크게 구분하지 않고, 서비스 기획과 개발을 함께 진행했습니다. 아이디어와 기능 설계를 논의하고 서로의 작업을 공유하며 협업했습니다.',
    description: '청년과 대학생의 주거 탐색을 돕고 전·월세 계약에서 확인해야 할 사항을 안내하는 AI 기반 주거 지원 웹서비스입니다.',
    stack: ['React', 'Vite', 'Python', 'FastAPI', 'SQLite', 'LLM API'],
    plannedStack: true,
    designOnly: true,
    problem: '대학생이 예산과 생활 조건에 맞는 집을 찾고 전·월세 계약에서 어떤 사항을 확인해야 할지 파악하는 과정의 어려움을 해결하고자 했습니다.',
    implementation: [
      '대학생의 주거 탐색 및 계약 경험을 파악하기 위한 수요 설문을 진행했습니다.',
      '자연어로 입력한 주거 조건을 해석하고 적합한 매물을 추천·비교하는 흐름을 기획했습니다.',
      '계약 정보에서 주의할 사항을 규칙 기반으로 점검하고, 확인할 근거와 질문을 안내하는 기능을 설계했습니다.',
      'Notion으로 팀의 요구사항과 작업 현황을 정리하며 협업했습니다.',
    ],
    flow: ['주거 조건 입력', 'AI 조건 해석', '매물 추천·비교', '계약 확인사항 안내'],
    verification: '당시 발표 준비 기록은 가상 매물 및 계약 정보를 활용한 시연을 전제로 했습니다. 실제 매물의 정확성이나 계약 위험 판단의 검증까지 완료한 서비스로 소개하지 않습니다.',
    next: '실제 공공 주거 데이터와 연계하고 추천 및 계약 확인사항 안내의 정확성을 검증하는 방향을 고려했습니다.',
  },
  {
    slug: 'oop-car-game',
    name: '객체지향 프로그래밍 오픈소스 게임',
    year: '2024',
    status: '학부 프로젝트',
    description: 'C++ 콘솔 자동차 게임에 아이템과 최고 점수 기능을 추가했습니다.',
    stack: ['C++', '객체지향 프로그래밍'],
    problem: '좌우로 차를 움직여 장애물을 피하는 기존 게임에 아이템과 점수 관련 규칙을 추가하는 과제였습니다.',
    implementation: [
      '아이템의 생성, 표시, 초기화, 충돌 판정에 필요한 공통 동작을 추상 클래스 Item에 정의했습니다.',
      'SlowItem은 Item을 상속해 아이템의 구체적인 동작을 구현합니다. 게임 종료 시에는 이번 점수를 이전 최고 점수와 비교해 갱신합니다.',
    ],
    verification: '공개 소스에서 기능과 구조를 확인했습니다. Windows 콘솔 API를 사용합니다. 플레이 테스트 결과는 확인된 기록이 없습니다.',
    next: '아이템 충돌과 최고 점수 갱신을 각각 재현하는 테스트를 작성합니다.',
    repository: 'https://github.com/assignmin/object-oriented-programming-opensource-game',
    designDiagram: { parent: 'Item', relationship: '상속', child: 'SlowItem' },
  },
  {
    slug: 'desktop-calendar',
    name: '캘린더 데스크톱 애플리케이션',
    year: '2024',
    status: '학부 프로젝트',
    description: '달력, 할 일 관리, 날씨 확인을 한곳에 모은 데스크톱 앱입니다.',
    stack: ['Python', 'PyQt6'],
    problem: '날짜를 확인하는 화면에서 할 일과 날씨도 함께 볼 수 있도록 기능을 한 앱에 모았습니다.',
    implementation: [
      'PyQt6로 날짜를 확인하는 달력 화면을 구성했습니다.',
      '달력과 함께 할 일을 관리하고 날씨를 확인하는 기능을 구현했습니다.',
    ],
    verification: '소스 검토에서 달력, 할 일 관리, 날씨 기능을 확인했습니다. 실행 테스트 결과는 확인된 기록이 없습니다.',
    next: '날짜 전환, 할 일 관리, 날씨 조회 실패 상황을 재현해 동작을 확인합니다.',
  },
];
