/**
 * 포트폴리오 데이터 파일 (Single Source of Truth)
 * ------------------------------------------------------------
 * 추후 실제 데이터로 교체할 때 이 파일만 수정하면 됩니다.
 * - [REAL]  : 실제 프로필 정보가 반영된 항목
 * - [DUMMY] : 예시로 채워둔 더미 데이터 (자유롭게 수정/삭제)
 * - 모든 텍스트는 { ko: "한국어", en: "English" } 구조입니다.
 */

window.PORTFOLIO_DATA = {
  // 실제 배포 시 상단 미리보기 안내 배너를 끄려면 false로 변경하세요.
  showDraftNotice: true,

  // [REAL] 기본 프로필 및 메타 정보
  profile: {
    name: {
      ko: "문상준",
      en: "Sangjun Moon",
    },
    role: {
      ko: "연구자 · 소프트웨어 엔지니어",
      en: "Researcher & Software Engineer",
    },
    affiliation: {
      ko: "충남대학교 석사 졸업",
      en: "M.S., Chungnam National University",
    },
    // [DUMMY] 자기소개 문구
    tagline: {
      ko: "견고한 시스템 설계와 실용적인 연구를 잇는 엔지니어입니다. 문제의 본질을 파악하고, 실제로 동작하며 유지보수 가능한 결과물을 만듭니다.",
      en: "An engineer bridging rigorous research and reliable systems. Focused on understanding core problems and building practical, maintainable software.",
    },
    aboutParagraphs: {
      ko: [
        "충남대학교에서 석사 학위를 취득하며 연구와 시스템 구현을 병행해 왔습니다. 실험 설계부터 데이터 파이프라인, 서버 운영 자동화까지 연구실과 실무 환경에서 마주하는 문제를 코드로 해결하는 데 강점이 있습니다.",
        "공식 연구 프로젝트 외에도 반복적인 워크플로우를 줄여주는 도구와 연구실 내부 인프라 유틸리티를 직접 제작해 오픈소스로 공유하고 있습니다.",
      ],
      en: [
        "I earned my M.S. at Chungnam National University, working at the intersection of academic research and practical systems engineering. I enjoy turning complex research workflows into clean, reproducible software.",
        "Beyond formal publications and projects, I regularly build lightweight developer tools and lab server utilities to automate repetitive tasks and share them on GitHub.",
      ],
    },
    // [REAL] 연락처: 이메일만 포함 (전화번호 제외)
    email: "msjoon185@gmail.com",
    links: {
      github: "https://github.com/Mcat00",
      // 추후 링크가 생기면 URL을 채우세요. 비워두면 화면에 표시되지 않습니다.
      scholar: "",
      linkedin: "",
      blog: "",
    },
    // 추후 assets/cv.pdf 파일을 올린 뒤 url을 "assets/cv.pdf"로 지정하세요.
    cv: {
      url: "",
      updatedAt: "2026.12",
    },
  },

  // [REAL + DUMMY] 학력 및 경력
  education: [
    {
      // [REAL]
      period: "2024.03 — 2026.02",
      institution: {
        ko: "충남대학교 대학원",
        en: "Chungnam National University (Graduate School)",
      },
      degree: {
        ko: "공학석사 졸업 (컴퓨터융합학부 · 예시 전공)",
        en: "M.S. in Computer Science & Engineering (Sample Major)",
      },
      details: {
        ko: "지능형 시스템 연구실(예시) · 석사학위논문: 대규모 실험 환경에서의 효율적 리소스 스케줄링 기법 연구",
        en: "Intelligent Systems Lab (Sample) · Thesis: Efficient Resource Scheduling in Large-Scale Experimental Environments",
      },
    },
    {
      // [DUMMY]
      period: "2018.03 — 2024.02",
      institution: {
        ko: "충남대학교",
        en: "Chungnam National University",
      },
      degree: {
        ko: "공학사 졸업 (예시 학과)",
        en: "B.S. in Computer Science (Sample)",
      },
      details: {
        ko: "학부연구생 활동, 캡스톤 디자인 우수상 수상 (더미 데이터)",
        en: "Undergraduate Research Assistant, Capstone Design Excellence Award (Sample)",
      },
    },
  ],

  experience: [
    {
      // [DUMMY]
      period: "2024.03 — 2026.02",
      organization: {
        ko: "충남대학교 지능형 시스템 연구실 (예시)",
        en: "Intelligent Systems Lab, CNU (Sample)",
      },
      role: {
        ko: "석사과정 연구원 · 랩 서버 관리자",
        en: "Graduate Research Assistant & Lab Server Admin",
      },
      highlights: {
        ko: [
          "산학협력 및 국가 연구과제 핵심 모듈 설계·구현 및 성능 평가",
          "멀티 GPU 연구실 서버 클러스터 환경 구축, Docker 기반 실험 격리 및 모니터링 자동화",
        ],
        en: [
          "Designed and evaluated core modules for industry-academia and national research grants.",
          "Managed multi-GPU lab servers with Dockerized environments and automated monitoring.",
        ],
      },
    },
    {
      // [DUMMY]
      period: "2025.07 — 2025.08",
      organization: {
        ko: "테크랩스 연구소 (예시 인턴십)",
        en: "TechLabs Research (Sample Internship)",
      },
      role: {
        ko: "하계 연구 인턴",
        en: "Summer Research Intern",
      },
      highlights: {
        ko: [
          "추론 파이프라인 병목 프로파일링 및 배치 처리 최적화를 통해 지연 시간 28% 단축",
        ],
        en: [
          "Profiled inference bottlenecks and optimized batching, reducing end-to-end latency by 28%.",
        ],
      },
    },
  ],

  // [DUMMY] 논문 (Publications)
  // type: "journal" | "conference" | "preprint"
  publications: [
    {
      id: "pub-2026-adaptive",
      year: 2026,
      type: "journal",
      title: {
        ko: "이종 컴퓨팅 클러스터를 위한 경량 적응형 작업 스케줄링 프레임워크",
        en: "A Lightweight Adaptive Task Scheduling Framework for Heterogeneous Compute Clusters",
      },
      authors: ["Sangjun Moon*", "Haneul Kim", "Jiwon Park"],
      highlightAuthor: "Sangjun Moon",
      venue: {
        ko: "Journal of Computing Systems (SCIE, 예시 저널)",
        en: "Journal of Computing Systems (SCIE, Sample Journal)",
      },
      summary: {
        ko: "워크로드 변동이 큰 연구용 클러스터에서 메모리 단편화와 유휴 시간을 줄이는 경량 스케줄러를 제안하고 실제 벤치마크에서 처리량 19.4% 향상을 입증했습니다.",
        en: "Proposed a lightweight scheduler reducing memory fragmentation and idle gaps on bursty research clusters, achieving a 19.4% throughput gain on real-world benchmarks.",
      },
      badges: ["First Author", "SCIE"],
      links: {
        paper: "#",
        code: "https://github.com/Mcat00",
        doi: "",
      },
      bibtex: `@article{moon2026adaptive,
  title={A Lightweight Adaptive Task Scheduling Framework for Heterogeneous Compute Clusters},
  author={Moon, Sangjun and Kim, Haneul and Park, Jiwon},
  journal={Journal of Computing Systems},
  year={2026}
}`,
    },
    {
      id: "pub-2025-compression",
      year: 2025,
      type: "conference",
      title: {
        ko: "엣지 환경에서의 저지연 추론을 위한 구조적 모델 경량화 기법",
        en: "Structured Model Compression for Low-Latency Inference on Edge Devices",
      },
      authors: ["Sangjun Moon", "Minho Lee", "Jiwon Park"],
      highlightAuthor: "Sangjun Moon",
      venue: {
        ko: "International Conference on Applied Computing (ICAC 2025, 예시 학회)",
        en: "International Conference on Applied Computing (ICAC 2025, Sample)",
      },
      summary: {
        ko: "연산량이 제한된 임베디드 장치에서 정확도 손실을 0.6% 이내로 유지하면서 추론 속도를 2.1배 개선한 프루닝·양자화 결합 파이프라인을 제시했습니다.",
        en: "Presented a combined pruning and quantization pipeline achieving 2.1x speedup on resource-constrained edge devices within 0.6% accuracy drop.",
      },
      badges: ["Oral", "Best Paper Finalist"],
      links: {
        paper: "#",
        code: "https://github.com/Mcat00",
        doi: "",
      },
      bibtex: `@inproceedings{moon2025compression,
  title={Structured Model Compression for Low-Latency Inference on Edge Devices},
  author={Moon, Sangjun and Lee, Minho and Park, Jiwon},
  booktitle={Proceedings of ICAC},
  year={2025}
}`,
    },
    {
      id: "pub-2024-kcc",
      year: 2024,
      type: "conference",
      title: {
        ko: "분산 학습 환경에서 체크포인트 I/O 오버헤드 분석 및 비동기 최적화",
        en: "Analysis and Asynchronous Optimization of Checkpoint I/O Overhead in Distributed Training",
      },
      authors: ["문상준", "김하늘", "박지원"],
      highlightAuthor: "문상준",
      venue: {
        ko: "한국정보과학회 학술발표논문집 (KCC 2024, 예시 국내학회)",
        en: "Korea Computer Congress (KCC 2024, Sample Domestic Conference)",
      },
      summary: {
        ko: "장시간 학습 중 발생하는 동기식 체크포인트 병목을 분석하고 백그라운드 스냅샷 방식을 적용해 학습 중단 시간을 64% 감소시켰습니다.",
        en: "Analyzed synchronous checkpoint stalls during long training runs and cut pause overhead by 64% via asynchronous background snapshots.",
      },
      badges: ["Domestic", "Best Paper"],
      links: {
        paper: "#",
        code: "",
        doi: "",
      },
      bibtex: `@inproceedings{moon2024checkpoint,
  title={Analysis and Asynchronous Optimization of Checkpoint I/O Overhead in Distributed Training},
  author={Moon, Sangjun and Kim, Haneul and Park, Jiwon},
  booktitle={Proceedings of Korea Computer Congress (KCC)},
  year={2024}
}`,
    },
  ],

  // [DUMMY] 공식 프로젝트 경험 (Projects)
  projects: [
    {
      period: "2025.03 — 2025.12",
      category: {
        ko: "산학협력 과제",
        en: "Industry-Academia R&D",
      },
      title: {
        ko: "실시간 센서 이상 탐지 및 스트리밍 분석 파이프라인",
        en: "Real-Time Sensor Anomaly Detection & Streaming Pipeline",
      },
      role: {
        ko: "핵심 아키텍처 설계 · 백엔드/모델 추론 엔진 개발",
        en: "Lead Architecture · Inference Engine & Backend",
      },
      description: {
        ko: "제조 설비에서 초당 수천 건 발생하는 시계열 로그를 실시간 수집·전처리하고 이상 징후를 100ms 이내에 탐지하는 파이프라인을 구축했습니다.",
        en: "Built an end-to-end streaming pipeline ingesting thousands of time-series events per second and flagging equipment anomalies within 100ms.",
      },
      metrics: {
        ko: "평균 추론 지연 42ms 달성 · 오탐률 31% 개선",
        en: "42ms avg. inference latency · 31% lower false-positive rate",
      },
      tags: ["Python", "PyTorch", "FastAPI", "Redis", "Docker"],
      links: {
        github: "https://github.com/Mcat00",
        demo: "",
      },
    },
    {
      period: "2024.06 — 2025.02",
      category: {
        ko: "국가 연구과제",
        en: "National Research Grant",
      },
      title: {
        ko: "멀티모달 데이터 벤치마크 및 자동 평가 플랫폼",
        en: "Multimodal Benchmark & Automated Evaluation Platform",
      },
      role: {
        ko: "데이터 파이프라인 구축 · 평가 자동화 엔진 개발",
        en: "Data Pipeline & Evaluation Harness",
      },
      description: {
        ko: "다수의 모델 실험 결과를 동일한 기준과 재현 가능한 시드 환경에서 자동 평가하고, 비교 리포트를 생성하는 내부 연구 플랫폼을 개발했습니다.",
        en: "Developed an internal benchmarking harness that runs reproducible evaluations across model variants and generates structured comparison reports.",
      },
      metrics: {
        ko: "반복 실험 세팅 시간 70% 단축 · 연구원 12명 공동 활용",
        en: "70% faster experiment setup · Used by 12 lab researchers",
      },
      tags: ["Python", "SQLite", "Linux", "Slurm", "CI/CD"],
      links: {
        github: "https://github.com/Mcat00",
        demo: "",
      },
    },
  ],

  // [DUMMY] 개인 제작물 및 도구 (Side Projects & Tools)
  // 공식 논문/프로젝트 외 깃허브 개인 제작물, 연구실 서버 유틸리티 등
  sideProjects: [
    {
      kind: {
        ko: "연구실 서버 도구",
        en: "Lab Server Tool",
      },
      title: {
        ko: "LabGPU-Watch — 연구실 GPU 서버 현황판",
        en: "LabGPU-Watch — Lab GPU Cluster Dashboard",
      },
      description: {
        ko: "공용 연구실 서버의 GPU 점유율, VRAM, 온도 및 실행 중인 프로세스를 웹에서 한눈에 확인하고 유휴 자원 알림을 보내는 초경량 모니터링 대시보드.",
        en: "An ultra-lightweight web dashboard for shared lab servers showing real-time GPU utilization, VRAM, temperature, active jobs, and idle alerts.",
      },
      tags: ["Go", "SSE", "Linux", "systemd"],
      status: {
        ko: "연구실 운영 중",
        en: "Running in Lab",
      },
      links: {
        github: "https://github.com/Mcat00",
        demo: "",
      },
    },
    {
      kind: {
        ko: "CLI 유틸리티",
        en: "CLI Utility",
      },
      title: {
        ko: "exp-snap — 실험 설정·로그 원클릭 스냅샷 도구",
        en: "exp-snap — One-Command Experiment Snapshot CLI",
      },
      description: {
        ko: "실험 실행 시점의 Git 커밋 해시, 하이퍼파라미터, 환경 패키지 목록을 자동으로 아카이브해 나중에 어떤 결과든 즉시 재현할 수 있게 만든 CLI.",
        en: "A tiny CLI that captures Git commit state, hyperparameters, and environment specs on each run so any past experiment stays reproducible.",
      },
      tags: ["Python", "CLI", "YAML", "Git"],
      status: {
        ko: "오픈소스",
        en: "Open Source",
      },
      links: {
        github: "https://github.com/Mcat00",
        demo: "",
      },
    },
    {
      kind: {
        ko: "웹 자동화",
        en: "Web Automation",
      },
      title: {
        ko: "PaperDigest — 관심 분야 최신 논문 요약 봇",
        en: "PaperDigest — Daily arXiv Paper Digest Bot",
      },
      description: {
        ko: "설정한 키워드에 맞는 신규 arXiv 논문을 매일 자동 수집·필터링해 연구실 메신저와 마크다운 노트로 정리해 주는 스케줄러 스크립트.",
        en: "Automated daily workflow fetching keyword-matched arXiv preprints and posting concise markdown digests to lab channels.",
      },
      tags: ["GitHub Actions", "Python", "RSS", "Markdown"],
      status: {
        ko: "개인 프로젝트",
        en: "Personal Build",
      },
      links: {
        github: "https://github.com/Mcat00",
        demo: "",
      },
    },
    {
      kind: {
        ko: "인프라 템플릿",
        en: "Infra Template",
      },
      title: {
        ko: "lab-devbox — 연구실 공용 Docker 개발환경 템플릿",
        en: "lab-devbox — Shared Lab Docker Dev Templates",
      },
      description: {
        ko: "신규 연구원이 CUDA·PyTorch·SSH 컨테이너 환경을 5분 만에 세팅할 수 있도록 정리한 표준 Dockerfile 및 compose 설정 모음.",
        en: "Curated Docker and compose templates allowing new lab members to spin up reproducible CUDA, PyTorch, and SSH workspaces in minutes.",
      },
      tags: ["Docker", "Shell", "CUDA", "Ubuntu"],
      status: {
        ko: "오픈소스",
        en: "Open Source",
      },
      links: {
        github: "https://github.com/Mcat00",
        demo: "",
      },
    },
  ],

  // [DUMMY] 기술 스택 (Skills & Stack)
  // 각 항목은 아래 방식 중 하나로 로고 이미지를 지정할 수 있습니다.
  // - devicon: "python" -> jsDelivr Devicon 공식 경량 SVG 자동 로드 (https://devicon.dev)
  // - deviconVariant: "plain" (생략 시 "original")
  // - iconUrl: "assets/icons/my-logo.svg" (직접 준비한 로컬 SVG/WebP 이미지 경로 또는 URL)
  // - svg: "sql" | "onnx" | "slurm" | "ssh" (내장 경량 인라인 SVG 아이콘)
  // - darkInvert: true (다크 모드에서 어두운 단색 로고를 밝게 반전)
  skills: [
    {
      category: {
        ko: "언어 (Languages)",
        en: "Languages",
      },
      items: [
        { name: "Python", devicon: "python" },
        { name: "C / C++", devicon: "cplusplus" },
        { name: "TypeScript", devicon: "typescript" },
        { name: "SQL", svg: "sql" },
        { name: "Bash / Shell", devicon: "bash", darkInvert: true },
      ],
    },
    {
      category: {
        ko: "연구 & 프레임워크 (Research & Frameworks)",
        en: "Research & Frameworks",
      },
      items: [
        { name: "PyTorch", devicon: "pytorch" },
        { name: "NumPy", devicon: "numpy" },
        { name: "Pandas", devicon: "pandas" },
        { name: "Scikit-learn", devicon: "scikitlearn" },
        { name: "FastAPI", devicon: "fastapi" },
        { name: "ONNX Runtime", svg: "onnx" },
      ],
    },
    {
      category: {
        ko: "서버 & 인프라 (Systems & DevOps)",
        en: "Systems & DevOps",
      },
      items: [
        { name: "Linux", devicon: "linux" },
        { name: "Ubuntu", devicon: "ubuntu" },
        { name: "Docker", devicon: "docker" },
        { name: "Git", devicon: "git" },
        { name: "GitHub Actions", devicon: "githubactions" },
        { name: "Nginx", devicon: "nginx" },
        { name: "Slurm", svg: "slurm" },
        { name: "SSH / Tunneling", svg: "ssh" },
      ],
    },
  ],

  // [DUMMY] 수상·특허·자격 (Awards & Patents)
  awards: [
    {
      year: "2025",
      type: {
        ko: "특허 출원",
        en: "Patent",
      },
      title: {
        ko: "이종 클러스터 환경에서의 동적 자원 할당 방법 및 장치 (예시)",
        en: "Method and Apparatus for Dynamic Resource Allocation in Heterogeneous Clusters (Sample)",
      },
      issuer: {
        ko: "대한민국 특허청 · 출원번호 10-2025-0000000",
        en: "KIPO · Application No. 10-2025-0000000",
      },
    },
    {
      year: "2024",
      type: {
        ko: "학술상",
        en: "Award",
      },
      title: {
        ko: "한국정보과학회 학술대회 우수논문상 (예시)",
        en: "Best Paper Award, Korea Computer Congress (Sample)",
      },
      issuer: {
        ko: "한국정보과학회 (KIISE)",
        en: "Korean Institute of Information Scientists and Engineers",
      },
    },
    {
      year: "2023",
      type: {
        ko: "공모전",
        en: "Competition",
      },
      title: {
        ko: "충남대학교 SW 캡스톤 디자인 우수상 (예시)",
        en: "Excellence Award, CNU Software Capstone Design (Sample)",
      },
      issuer: {
        ko: "충남대학교 SW중심대학사업단",
        en: "Chungnam National University",
      },
    },
  ],
};
