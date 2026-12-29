export const profile = {
  name: '배정민',
  englishName: 'Jeongmin Bae',
  school: '충북대학교',
  department: '소프트웨어학부',
  academicYear: '3학년 진급 예정',
  github: 'https://github.com/assignmin',
  interests: ['백엔드', '클라우드 인프라', 'AI 서비스'],
};

export const education = {
  description: '2023년 소프트웨어학부에 입학해 프로그래밍과 컴퓨터 시스템의 기초를 익혔습니다. 현재는 학부에서 배운 이론을 프로젝트와 실습에 적용하며 개발 경험을 확장하고 있습니다.',
};

export const skillGroups = [
  {
    name: 'Languages',
    subtitle: '프로그래밍 언어',
    icon: 'code',
    technologies: ['C', 'C++', 'Java', 'Python', 'SQL'],
  },
  {
    name: 'Application & Graphics',
    subtitle: '애플리케이션 · 그래픽스',
    icon: 'graphics',
    technologies: ['OpenGL', 'GLSL', 'GLUT', 'PyQt6'],
  },
  {
    name: 'Cloud & Database',
    subtitle: '클라우드 · 데이터베이스',
    icon: 'cloud',
    technologies: ['Oracle Cloud', 'Linux', 'MySQL', 'SSH'],
  },
  {
    name: 'Development Tools',
    subtitle: '개발 도구 · 환경',
    icon: 'tools',
    technologies: ['Git', 'GitHub', 'VS Code', 'IntelliJ IDEA'],
  },
];

interface JourneyEntry {
  period: string;
  year?: number;
  title: string;
  description: string;
  links: { label: string; url: string }[];
}

export const journey: JourneyEntry[] = [
  {
    period: '2023',
    year: 2023,
    title: '소프트웨어학부 입학',
    description: 'C 언어와 컴퓨터 시스템의 기초를 익히며 소프트웨어 개발에 첫발을 내디뎠습니다.',
    links: [],
  },
  {
    period: '2024',
    year: 2024,
    title: '프로그래밍 기초를 학부 과제에 적용',
    description: '여름방학에 C 문법을 연습했습니다. 학부 과제에서는 C++ 자동차 게임에 기능을 추가하고 Python으로 캘린더 앱을 만들었습니다.',
    links: [
      { label: 'C 학습 기록', url: 'https://github.com/assignmin/2024-summer-vacation-c-study' },
      { label: '학부 프로젝트', url: '#projects' },
    ],
  },
  {
    period: '2025',
    year: 2025,
    title: 'Java와 객체지향 개념 학습',
    description: 'Java 문법과 객체지향 개념을 다시 익히고, 컬렉션·스레드·입출력 예제를 직접 작성하며 사용법을 정리했습니다.',
    links: [{ label: 'Java 학습 기록', url: 'https://github.com/assignmin/Java-study' }],
  },
  {
    period: '2026',
    year: 2026,
    title: 'AI 서비스·컴퓨터 그래픽스·클라우드 경험 확장',
    description: '우왕톤에서 AI 주거 지원 서비스 SAFE-HOME을 팀 프로젝트로 진행했습니다. 컴퓨터 그래픽스 수업에서는 Clockwork Village를 제작하고, 겨울계절학기에는 Oracle Cloud 서버 환경 구축을 실습하고 있습니다.',
    links: [
      { label: 'SAFE-HOME', url: 'projects/safe-home/' },
      { label: 'Clockwork Village', url: 'projects/clockwork-village/' },
      { label: '클라우드 실습', url: '#cloud' },
    ],
  },
];

export const cloudPractice = {
  name: 'Oracle Cloud 서버 환경 구축',
  context: '2026 겨울계절학기 · Cloud·AI서비스 입문',
  status: '진행 중',
  description: '현재 수강 중인 계절학기에서 클라우드 인프라와 데이터베이스 환경 구축을 실습하고 있습니다. 아래는 지금까지 수행한 실습 내용입니다.',
  steps: [
    { title: '컴퓨트 인스턴스', label: 'Compute', description: 'OCI에서 Linux 인스턴스를 생성하고 OpenJDK 17을 설치했습니다.', concepts: ['Compute', 'Linux', 'OpenJDK 17'] },
    { title: 'SSH 원격 접속', label: 'SSH', description: '로컬 터미널에서 SSH를 통해 인스턴스에 원격 접속하고 Linux 환경을 설정했습니다.', concepts: ['SSH', 'Linux', 'Terminal'] },
    { title: 'Block Volume', label: 'Storage', description: '블록 볼륨을 연결하고 마운트한 뒤 UUID를 활용해 fstab에 등록했습니다.', concepts: ['Block Volume', 'Mount', 'fstab'] },
    { title: 'MySQL 데이터베이스', label: 'Database', description: 'MySQL을 설치하고 데이터베이스와 사용자를 생성하며 접속 및 권한 설정을 실습했습니다.', concepts: ['MySQL', 'SQL', 'GRANT'] },
  ],
};

export const activities = [
  {
    name: '우왕톤',
    project: 'SAFE-HOME',
    description: '충북대학교 소프트웨어학부·전기공학부·컴퓨터공학부 연합 AI 해커톤에 CJB.zip 팀으로 참가했습니다.',
  },
];
