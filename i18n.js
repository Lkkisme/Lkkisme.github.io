(function () {
  var PAGE_META = {
    overview: {
      en: {
        title: "Kangkai Liang — Experimental Physics, Optics & AI Systems",
        desc: "Kangkai Liang — Ph.D. in Chemical Physics (UC San Diego). First single-molecule infrared spectroscopy with STM (Science 2026), theoretical physics, optical simulations, Rust/CUDA systems, and verifiable scientific AI."
      },
      zh: {
        title: "梁康楷 — 实验物理、光学与 AI 系统",
        desc: "梁康楷 — 加州大学圣地亚哥分校化学物理博士。首次用扫描隧道显微镜测出单分子红外振动光谱（Science 2026），涵盖黑洞混沌与三体轨道、实时光学仿真、纯 Rust/CUDA 系统及可验真科学 AI。"
      }
    },
    research: {
      en: {
        title: "Research & Publications — Kangkai Liang",
        desc: "Thirteen publications and five ACS journal front covers by Kangkai Liang across single-molecule infrared STM, ultrafast microscopy, nonlinear electrodynamics, chaotic dynamics, and scientific AI."
      },
      zh: {
        title: "论文与学术成果 — 梁康楷",
        desc: "梁康楷的 13 篇学术论文与 5 篇 ACS 期刊正封面，涵盖单分子红外 STM、超快与莫尔显微学、非线性电动力学、黑洞混沌动力学与科学智能体。"
      }
    },
    systems: {
      en: {
        title: "Systems, Benchmarks & Metrology — Kangkai Liang",
        desc: "Blackwell CUDA kernels, pure-Rust desktop automation and GPU relay tools (WinGlide, ColabGlide), infrared STM instrumentation, verifiable scientific AI benchmarks, and semiconductor metrology engineering by Kangkai Liang."
      },
      zh: {
        title: "系统、评测与工业量测 — 梁康楷",
        desc: "梁康楷构建的 Blackwell CUDA 算子、纯 Rust 工具（WinGlide、ColabGlide）、中红外 STM 仪器平台、实时物理模拟器、可验真科学 AI 基准与半导体计算量测系统。"
      }
    },
    about: {
      en: {
        title: "About — Kangkai Liang",
        desc: "Background, experience, education, honors, and contact for Kangkai Liang."
      },
      zh: {
        title: "关于我 — 梁康楷",
        desc: "梁康楷的科研与工程经历、教育背景、主要荣誉与联系方式。"
      }
    }
  };

  var ZH = {
    // Shared header & footer
    "brand": "梁康楷",
    "nav.overview": "概览",
    "nav.research": "论文",
    "nav.systems": "系统",
    "nav.about": "关于",
    "footer.copy": "© 2026 梁康楷",
    "footer.scholar": "谷歌学术 ↗",
    "link.scholar": "谷歌学术",
    "link.email": "邮箱",
    "link.research_covers": "论文与封面 →",

    // Overview Hero
    "hero.eyebrow": "实验物理 · 光学 · AI 系统",
    "hero.title": "梁康楷",
    "hero.lead": "主导搭建仪器，在扫描隧道显微镜下首次测出单分子红外振动光谱（Science 2026），早期论文涵盖黑洞混沌与非线性电动力学。现专注于计算量测、原生 Rust/CUDA 系统、可验真科学 AI 与实时光学仿真。",
    "hero.cred.doc.k": "博士学位",
    "hero.cred.doc.v": "化学物理博士",
    "hero.cred.doc.org": "加州大学圣地亚哥分校 (<span class=\"tnum\">2026</span>)",
    "hero.cred.ind.k": "工业研发",
    "hero.cred.ind.v": "机器学习量测与计算研发",
    "hero.cred.ind.org": "应用材料 (Applied Materials)",
    "hero.cred.pub.k": "学术发表",
    "hero.cred.pub.v": "<em class=\"science-red\">Science</em> (<span class=\"tnum\">2026</span>)",
    "hero.cred.pub.sub": "13 篇论文 · <span class=\"nowrap\">5 篇 ACS 封面</span> · 编辑精选",

    // Optical Mini-Exhibit Toolbar
    "optics.title": "OLED 水滴微腔",
    "optics.open_sim": "打开模拟器 ↗",
    "optics.sim": "模拟器 ↗",
    "optics.view": "视角",
    "optics.microcavity": "微腔干涉",
    "optics.lambertian": "朗伯对照",
    "optics.subpixels": "子像素",
    "optics.try": "<strong>现在就能亲手试：</strong>往 OLED 手机屏滴一小滴水、侧看可见变色 RGB 月牙，拖动即可旋转。",

    // Overview Selected Work
    "work.h2": "代表工作",
    "work.sub": "单分子红外物理、可自证基准、非线性混沌动力学与原生 Rust/CUDA 系统",
    "work.all_pubs": "全部 13 篇论文 →",

    "work.sci.kicker": "<span class=\"plate-idx\">01</span> · <span class=\"no-upper\">IRiSTM</span> · <span class=\"science-red no-upper\">Science</span> 391, 807–811 (2026)",
    "work.sci.h3": "扫描隧道显微镜单分子红外光谱",
    "work.sci.punch": "首次在扫描隧道显微镜中测出单个分子的红外振动光谱，通过隧道结内振动驱动的分子运动直接读出。",
    "work.sci.prose": "在加州大学圣地亚哥分校搭建超高真空红外 STM 平台，将波长可调的飞秒中红外脉冲耦合进隧道纳米腔，在 Cu(100) 表面记录单个分子的红外作用光谱。",
    "work.sci.pub.k": "期刊",
    "work.sci.regime.k": "技术路线",
    "work.sci.regime.v": "飞秒中红外 STM",
    "work.sci.sub.k": "媒体报道",
    "work.sci.sub.v": "10 家媒体报道",
    "work.sci.doi": "论文原文 (DOI) ↗",
    "work.sci.dryad": "Dryad 开放数据 ↗",
    "work.sci.ucsd": "UCSD 官方报道 ↗",
    "work.sci.tbs": "TBS 科学基准 #887 ↗",
    "work.sci.press_all": "全部 10 家报道 →",

    "work.ale.kicker": "<span class=\"plate-idx\">02</span> · ALE-CHEM · 可证双边能量界 (2026)",
    "work.ale.h3": "强关联活性空间的可证双边能量界",
    "work.ale.punch": "无需预设答案库，凭可证能量上下界证书直接评测前沿科学智能体。",
    "work.ale.prose": "面向 16–30 轨道强关联体系的自验证计算化学基准：模型须同时给出显式变分上界与对偶平方和下界证书，由离线纯 Rust 向外舍入区间算术验证器核算，将可证能量界宽度压至 ≤ 1.6 mHa。",
    "work.ale.bench": "基准题目 ↗",
    "work.ale.essay": "技术长文 ↗",
    "work.ale.org": "ALE Physics ↗",

    "orbit.fig8": "8 字轨道",
    "orbit.moth": "蛾形轨道",
    "orbit.bh": "黑洞混沌",
    "orbit.reset": "重置",
    "regime.title": "Blackwell sm_120 · IQ3_S 张量核心对比 DP4A",
    "regime.baseline": "1.0× DP4A 基线",
    "regime.xaxis": "批处理规模 T · 9 个 IQ3_S 形状与 T=224 峰值",
    "regime.foot": "RTX 5090 Laptop · 9 个 IQ3_S 形状 · 40 形状 fp64 套件通过",
    "work.th.kicker": "<span class=\"plate-idx\">03</span> · 理论物理 · 非线性与混沌动力学 (2020–2021)",
    "work.th.h3": "黑洞混沌、非线性电动力学与三体周期轨道",
    "work.th.punch": "直观比较经典三体周期轨道与黑洞近视界轨迹在微小速度扰动下的演化分岔。",
    "work.th.prose": "浏览器实时 RK4 积分演示经典文献中的三体周期轨道（8 字轨道与蛾形轨道）以及黑洞近视界受扰混沌轨迹，呼应三篇理论物理论文（Melnikov 黑洞混沌、Rindler 运动与 Born–Infeld 相变）。",

    "work.cu.kicker": "<span class=\"plate-idx\">04</span> · Basalt · Blackwell sm_120 CUDA (2026)",
    "work.cu.h3": "Blackwell GPU 的 Tensor-Core IQ3_S 算子",
    "work.cu.punch": "覆盖访存到算力 Roofline 区间的 3-bit 反量化与张量核心矩阵乘，随 Windows/WSL2 稳定性修复合入主仓。",
    "work.cu.prose": "基于 128B 对齐的 2 KiB 共享内存查表实现，配套拆分 qproj 内核、DllMain 退出死锁修复与 NVML 功耗遥测回退，在 Basalt v0.7.3 发布日志中三次致谢。",
    "work.cu.prs": "5 个已合并 PR ↗",
    "work.cu.more": "更多系统与基准 →",

    "work.wg.kicker": "<span class=\"plate-idx\">05</span> · WinGlide · 纯 Rust 桌面自动化 (2026)",
    "work.wg.h3": "WinGlide — 原生后台 Windows 自动化服务",
    "work.wg.punch": "让桌面智能体通过 Win32 与 UI Automation 后台操控原生应用，不抢占前台鼠标。",
    "work.wg.prose": "单文件约 3.7 MiB 的纯 Rust MCP 服务，整合后台优先窗口感知、Win32/UIA 输入投递与结构化控件树快照，零 Python / Electron 依赖，直接驱动原生 Windows 桌面应用。",
    "work.wg.more": "全部系统 →",

    // Five ACS Covers (Overview & Research)
    "covers.h2": "期刊正封面",
    "covers.sub": "五篇 ACS 期刊正封面，涵盖分子结、莫尔材料、超快光学与 STM 限域催化",
    "covers.all": "全部论文 →",
    "cover.jacs.bib": "<span class=\"nowrap\">2026 · 第 148 卷第 23 期</span><span class=\"cover-dot\"> · </span><span class=\"cover-role\">合作作者</span>",
    "cover.jacs.topic": "分子开关中的分子间耦合调控",
    "cover.jpca.bib": "<span class=\"nowrap\">2025 · 第 129 卷第 7 期</span><span class=\"cover-dot\"> · </span><span class=\"cover-role\">合作作者</span>",
    "cover.jpca.topic": "单杂螺烯分子结中的库仑输运",
    "cover.aem.bib": "<span class=\"nowrap\">2024 · 第 6 卷第 3 期</span><span class=\"cover-dot\"> · </span><span class=\"cover-role\">共同一作</span>",
    "cover.aem.topic": "二维 TMD 莫尔量子态的 STM 可视化",
    "cover.aom.bib": "<span class=\"nowrap\">2023 · 第 1 卷第 5 期</span><span class=\"cover-dot\"> · </span><span class=\"cover-role\">第一作者</span>",
    "cover.aom.topic": "编辑精选 · 时间分辨超快 STM 综述",
    "cover.jacs22.bib": "<span class=\"nowrap\">2022 · 第 144 卷第 22 期</span><span class=\"cover-dot\"> · </span><span class=\"cover-role\">封面绘制</span>",
    "cover.jacs22.topic": "STM 纳米限域诱导氢气分子催化解离",

    // Research page
    "res.h1": "论文与学术成果",
    "res.intro": "共 13 篇同行评议论文、已录用稿件与预印本，涵盖单分子红外振动光谱、超快与莫尔 STM、求解器验真的科学智能体，以及非线性电动力学与黑洞混沌动力学。完整引用指标见 <a class=\"text-link\" href=\"https://scholar.google.com/citations?user=4I97p_oAAAAJ\" target=\"_blank\" rel=\"noopener\">谷歌学术 ↗</a>。",
    "res.h2": "论文列表",
    "res.sub": "按时间倒序 · 2020–2026 · 加粗为本人署名位次",
    "res.f.all": "全部 (13)",
    "res.f.first": "一作 / 共一 (6)",
    "res.f.cover": "论文封面 (4)",
    "res.f.theory": "理论物理 (3)",
    "res.f.ai": "科学 AI (2)",
    "pill.press10": "10 家媒体报道",
    "pill.cofirst": "共同一作",
    "pill.cover": "期刊封面",
    "pill.ec": "编辑精选",
    "pill.cover_ec": "期刊封面 · 编辑精选",
    "pill.accepted": "已录用",
    "pill.preprint": "预印本",
    "meta.first_ir": "首次单分子红外 STM 光谱",
    "meta.ieee_agents": "求解器验真电网智能体",
    "meta.verifier_suite": "可执行验证套件",
    "meta.rindler_chaos": "近视界混沌动力学",
    "meta.bh_chaos": "Melnikov 黑洞混沌",
    "meta.nonlinear_ed": "非线性电动力学",
    "link.code": "代码 ↗",
    "btn.cover": "封面",
    "res.press.label": "媒体专题报道 (10)",
    "press.scu": "四川大学物理学院 ↗",
    "res.cards.h2": "论文图解卡片",
    "res.cards.sub": "全部 13 篇论文配以原刊图版、TOC 摘要图与期刊封面（点击大图可放大）",
    "pc.press10": "10 家报道 ↑",
    "pc.01": "在 Cu(100) 表面超高真空隧道纳米腔中首次测出单个分子的红外振动指纹光谱。",
    "pc.02": "通过分子组装体中的近邻分子间耦合，精准调控多能级分子开关的结构跃迁路径。",
    "pc.03": "在 IEEE 输电基准上将大语言模型智能体与交流潮流求解器深度耦合的电网系统教程。",
    "pc.04": "将全球开源科研代码转化为可执行验真环境，贡献含 36 项核验的 Quantum ESPRESSO 套件。",
    "pc.05": "利用模式选择性非弹性电子隧穿振动激发，在纳米尺度可控切换单分子构象。",
    "pc.06": "在单杂螺烯分子结中空间分辨测量电子输运过程的局部库仑相互作用与充电态。",
    "pc.07": "实空间 STM 综述二维过渡金属硫族化物莫尔超晶格中的平带、维格纳晶体与强关联态。",
    "pc.08": "揭示分子掺杂二维 MoS₂ 异质结界面亚皮秒级电荷转移与长寿命三激子形成机制。",
    "pc.09": "系统综述全电学、太赫兹与光学泵浦-探测时间分辨 STM 实现亚皮秒原子级成像的进展。",
    "pc.10": "梳理电子自旋共振 STM（ESR-STM）探测与操控表面单原子/分子量子相干性的前沿方法。",
    "pc.11": "研究广义不确定原理最小长度修正下，林德勒视界附近粒子运动的混沌演化与李雅普诺夫指数。",
    "pc.12": "采用 Melnikov 解析方法严格判定最小长度效应下受扰黑洞周围的同宿缠结与混沌阈值。",
    "pc.13": "给出巨正则系综下 Born–Infeld 非线性电动力学黑洞的完整热力学相图与重入相变边界。",

    // Systems page
    "sys.h1": "系统、评测与工业量测",
    "sys.intro": "涵盖自研精密仪器、底层 GPU 算子、原生 Rust 软件与科学 AI 评测基准，全部由物理模型、确定性验证器或工业金标准核验。",
    "sys.s1.h2": "底层算子、自研仪器与原生系统",
    "sys.s1.sub": "合入上游主仓的 C++/CUDA 内核、精密科研仪器与独立原生软件",
    "sys.basalt.h3": "Blackwell GPU 的 Tensor-Core IQ3_S 算子",
    "sys.basalt.p": "在 NVIDIA Blackwell (<code>sm_120</code>) 上，3-bit <code>IQ3_S</code> 矩阵乘随批大小跨越 Roofline 边界：单步解码 (<code>T = 1</code>) 受限于显存带宽，批处理预填充则趋近算力上限，并借 128B 对齐的 2 KiB 共享内存查表加速反量化。该算子栈及 Windows/WSL2 稳定性修复已分 5 个 PR 合入上游主仓。",
    "sys.pr.1570": "Blackwell sm_120 Tensor-Core IQ3_S 矩阵乘 (2 KiB 共享内存查表，在 40 形状套件内完成 IQ3_S fp64 校验)",
    "sys.pr.1570.tag": "最高 2.82×",
    "sys.pr.1986": "面向 ≥ 128 个 SM 的拆分 qproj IQ3_S 内核，将关键路径延迟降低 <span class=\"nowrap\">20–24%</span>",
    "sys.pr.1990": "修复 Windows DllMain 退出死锁与 Python 管道关闭残留僵尸进程",
    "sys.pr.2088": "WSL2 锁页内存 cudaHostAlloc 回退路径、共享映射表与故障注入单测",
    "sys.pr.1989": "笔记本独显 NVML 功耗上限遥测兼容回退",
    "sys.basalt.prs": "5 个核心已合并 PR ↗",
    "sys.basalt.repo": "Basalt 代码仓 ↗",
    "sys.bench.sub": "IQ3_S 相对 DP4A 峰值加速 (PR #1570)",
    "sys.bench.r1": "T = 224 预填充 (qkv 2560×10240 冷缓存)",
    "sys.bench.r2": "T = 128 批处理 (9 形状加速区间)",
    "sys.bench.r3": "旧版 DP4A 量化基线 (native_mmvq)",
    "sys.bench.r4": "T = 1 单步解码 (访存受限)",
    "sys.bench.foot": "基于已合并 PR #1570 在 NVIDIA Blackwell (<code>sm_120</code>, RTX 5090 Laptop) 实测，区间条覆盖 9 个新增支持形状。",
    "sys.native1.k": "纯 Rust · Win32 与 UI Automation",
    "sys.native1.p": "直接向后台窗口投递 Win32 消息与 UI Automation 控件指令，结合 DPI 归一化无障碍控件树快照，仅在目标软件拒绝后台输入时显式切换前台。",
    "sys.native4.k": "纯 Rust · 跨会话 Colab GPU 自动接力",
    "sys.native4.p": "零 unsafe 纯 Rust 命令行工具（Windows 约 1.2 MiB，含 macOS/Linux 预编译包），跨 Colab 单次会话时长编排多天断点安全的 H100/G4/A100 连续训练，内置 SHA-256 增量硬链接快照、孤儿卡清理与虚拟机内失联自毁退租。",
    "sys.native4.rel": "版本下载 ↗",
    "sys.native2.k": "WebGL2 与实时物理仿真",
    "sys.native2.h4": "OLED 水滴三维光追与动力学模拟器",
    "sys.native2.p": "独立 GLSL 片段光追引擎，模拟顶发射 PenTile OLED 水滴折射与微腔色散，配套经典三体周期轨道与黑洞混沌轨迹的实时 RK4 积分演示。",
    "sys.native2.orbits": "体验实时轨道 →",
    "sys.native3.k": "精密仪器 · 光学耦合 · 超高真空控制",
    "sys.native3.h4": "IRiSTM 单分子红外 STM 仪器平台",
    "sys.native3.p": "在 UCSD 从空实验室定制搭建超高真空低温 STM 腔体，打通可调谐飞秒中红外自由空间纳米腔耦合光路与锁相作用谱自动采集链。",

    "sys.s2.h2": "可验真科学 AI 评测基准",
    "sys.s2.sub": "自带确定性核验的物理、量子化学与可执行科研环境",
    "sys.b1.k": "项目统筹与基准作者",
    "sys.b1.p": "统筹 ALE Physics 与 ALE Chemistry 开放难题评测并主导 ALE-CHEM-EXACT-BRACKET：模型提交显式变分上界与对偶平方和下界证书，由离线纯 Rust 向外舍入区间算术验证器核算至界宽 ≤ 1.6 mHa。",
    "sys.ale.prob": "基准题目 ↗",
    "sys.ale.essay": "技术长文 ↗",
    "sys.b2.k": "已合入上游主仓 · PR #887",
    "sys.b2.p": "脱胎于上方 IRiSTM 单分子红外作用谱物理：提交离线分析程序，在独立断网容器验证器中接受 3 组密封、共 18 种未知分子的盲测，考核读出延迟反卷积、连续时间动力学外推与开放集同位素归属（60/60 种子复现通过，0/21 机制消融通过）。",
    "sys.b2.pr": "已合并 PR #887 ↗",
    "sys.stm.dryad": "Dryad 开放数据 ↗",
    "sys.b3.k": "核心成员与论文作者",
    "sys.b3.p": "构建可执行 Quantum ESPRESSO 第一性原理任务，围绕自洽总能、原子受力与晶格弛豫完成离线赝势验证，并向 ScienceIDE (arXiv:2609.19134) 合入 36 项自动检查套件。",
    "sys.b3.pr": "ScienceIDE PR #635 ↗",
    "sys.b4.k": "领域审稿人与求解器验真智能体",
    "sys.b4.p": "担任 OpenRSI-Physics 领域审稿人审核开放物理难题与确定性校验程序，并共同构建在 IEEE 输电基准上经非线性交流潮流求解器核验的电网智能体 (Applied Energy, 2026)。",

    "sys.s3.h2": "工业计算量测与物理反演研发",
    "sys.s3.sub": "半导体三维量测、计算几何、激光物理反演与智能体研发基础设施 (Applied Materials, 2026)",
    "sys.am1.t": "三维激光共聚焦与整板量测",
    "sys.am1.p": "整板共聚焦扫描大量耗时在空白切割道与翘曲焦面上。开发 C#/WPF 无人值守空白跳扫、焦面预测锁定与面向 310×310 mm 面板的局部 EDT 凸点共面度分析链。",
    "sys.am1.m": "<span class=\"m-chip\">约 2 个月 → 4 天</span><span class=\"m-chip\">&gt;18,600 扫描</span><span class=\"m-chip\">单板 13 万凸点</span>",
    "sys.am2.t": "SEMI P39 OASIS 版图几何引擎",
    "sys.am2.p": "前端直接检视数万环满幅掩模版图时，常规 SVG 渲染极易卡顿。构建零依赖字节级 OASIS 解析与分块 Path2D 渲染引擎，精确对齐 KLayout 金标准，并配套正交点阵轮廓追踪器。",
    "sys.am2.m": "<span class=\"m-chip\">9,653 → 7.4 ms (约 1,300×)</span><span class=\"m-chip\">解析 0 DBU (20/20)</span><span class=\"m-chip\">轮廓 IoU 0.953</span>",
    "sys.am5.t": "3D-Memory TEM 多层 AI 与亚纳米粗糙度",
    "sys.am5.p": "人工透射电镜量测难以覆盖百层堆叠存储结构。结合 YOLO11n 结构先验与受限双壁 Viterbi/DP 亚像素追踪，在物理纳米尺度稳定提取双侧凹槽与侧壁粗糙度。",
    "sys.am5.m": "<span class=\"m-chip\">40 批次 (约 100 层)</span><span class=\"m-chip\">P/R 0.986/0.991</span><span class=\"m-chip\">0.017 nm 重采样 σ</span>",
    "sys.am3.t": "暗场晶圆缺陷与 360 射线光学 CD",
    "sys.am3.p": "高通量暗场光学检测会产生大量噪声虚警，极易淹没下游复检机台。开发暗场颗粒筛检与含 28 项标准字段的 KLARF 1.2 晶圆缺陷图导出以精准对接 SEM/EDS 复检，并结合 360 射线极坐标亚像素圆拟合提取铜柱 CD。",
    "sys.am3.m": "<span class=\"m-chip\">72,000+ 光学图</span><span class=\"m-chip\">181,547 铜柱</span><span class=\"m-chip\">KLARF 1.2</span>",
    "sys.am4.t": "激光背面应力反演与热累积物理",
    "sys.am4.p": "背面激光应力整形需要在压平晶圆翘曲与抑制多点热累积之间权衡。构建上下界约束投影 FISTA 伴随求解器，在 Kirchhoff 薄板极限下压降曲率并定位未冷却多点热过冲边界。",
    "sys.am4.m": "<span class=\"m-chip\">−86% 3σ 曲率</span><span class=\"m-chip\">2.58× 热过冲</span><span class=\"m-chip\">Kirchhoff 伴随求解</span>",
    "sys.am6.t": "智能体研发闭环与回放门禁护栏",
    "sys.am6.p": "量测视觉标注瓶颈与研发智能体命令误拦都会拖慢工程闭环。搭建跨 6 个工程组的桌面端主动学习工作台支撑上方视觉检出，并基于 18,071 次历史工具调用回放校准 4 道确定性运行时护栏，同时全部预设危险回归用例保持拦截。",
    "sys.am6.m": "<span class=\"m-chip\">18,071 回放调用</span><span class=\"m-chip\">回放 0 误拦</span><span class=\"m-chip\">3,573 校验框</span>",

    // About page
    "abt.h1": "关于我",
    "abt.intro": "搭建精密光学仪器、确定性验证器与原生 Rust/CUDA 系统，贯通实验物理与科学 AI。",
    "abt.bg.h2": "背景",
    "abt.bg.p1": "本科从理论物理起步，训练出捕捉严格数学不变量与混沌边界的直觉。加入加州大学圣地亚哥分校新建实验室并从空房间白手搭台后，更切身体会到当光学、超高真空、低温、低噪声电子学与数据分析交汇在单个分子上时，任何一环漂移都会淹没单分子信号。将可调飞秒中红外脉冲耦合进隧道结，我们在 Cu(100) 表面测出了首例扫描隧道显微镜单分子红外振动光谱（<em class=\"science-red\">Science</em>，2026）。",
    "abt.bg.p2": "离开低温腔室后，我把这套实证查验的习惯带进了硅谷研发与开源系统：在应用材料（Applied Materials）从事半导体机器学习量测与激光反演建模，同时构建 NVIDIA Blackwell CUDA 算子、纯 Rust 系统工具（WinGlide、ColabGlide）、可验真科学 AI 基准（ALE Physics/Chemistry、Terminal-Bench Science、SciTra、OpenRSI&#8209;Physics），以及实时光学仿真。",
    "abt.exp.h2": "经历",
    "abt.exp.amat.org": "应用材料 (Applied Materials)",
    "abt.exp.amat.sub": "机器学习量测与计算研发 · 美国硅谷",
    "abt.exp.ale.sub": "基准统筹与作者 (ALE) · 核心成员 (SciTra) · 领域审稿人 (OpenRSI)",
    "abt.exp.ale.date": "2025–至今",
    "abt.exp.ucsd.org": "加州大学圣地亚哥分校 · SMALL 课题组",
    "abt.exp.ucsd.sub": "博士研究员 · 单分子中红外 STM 与超快光学",
    "abt.edu.h2": "教育背景",
    "abt.edu.ucsd.org": "加州大学圣地亚哥分校 (UC San Diego)",
    "abt.edu.ucsd.sub": "化学物理博士（单分子光谱与超快光学）",
    "abt.edu.ucb.org": "加州大学伯克利分校 (UC Berkeley)",
    "abt.edu.ucb.sub": "访问学者，物理系（王枫教授课题组）· 金胶带剥离（>99% 单层产率）与二维 TMD 莫尔光学表征",
    "abt.edu.oxf.org": "牛津大学 (University of Oxford)",
    "abt.edu.oxf.sub": "访问学生",
    "abt.edu.scu.org": "四川大学 (Sichuan University)",
    "abt.edu.scu.sub": "物理学学士",
    "abt.hon.h2": "主要荣誉",
    "abt.hon.1.t": "五篇 ACS 期刊正封面与编辑精选",
    "abt.hon.1.s": "JACS (2026)、JPCA (2025)、ACS AEM (2024)、ACS AOM (2023)、JACS (2022 封面绘制)",
    "abt.hon.2.t": "ASM Abe Hurlich 奖学金",
    "abt.hon.2.s": "美国材料学会（ASM International）圣地亚哥分会",
    "abt.hon.3.t": "ACS SCI-MIX 最佳海报奖",
    "abt.hon.3.s": "美国化学会（ACS）全国年会",
    "abt.hon.4.t": "NSF MRSEC 博士聚焦人物 & Powell 奖学金",
    "abt.hon.4.s": "加州大学圣地亚哥分校",
    "abt.prof.h2": "联系与主页",
    "abt.prof.email": "联系邮箱",
    "abt.prof.scholar": "谷歌学术"
  };

  window.__KANGKAI_I18N_LABEL__ = function (el, isZh) {
    var key = el.getAttribute("data-i18n");
    if (el._enText === undefined) el._enText = el.textContent;
    return (isZh && ZH[key] !== undefined) ? ZH[key] : el._enText;
  };

  function getLang() {
    return document.documentElement.getAttribute("data-lang") === "zh" ? "zh" : "en";
  }

  function applyLang(lang, isUserToggle) {
    var root = document.documentElement;
    var isZh = lang === "zh";
    root.setAttribute("data-lang", isZh ? "zh" : "en");
    root.setAttribute("lang", isZh ? "zh-CN" : "en");
    try { localStorage.setItem("kangkai-lang", isZh ? "zh" : "en"); } catch (e) {}

    var pageKey = root.getAttribute("data-page");
    if (pageKey && PAGE_META[pageKey]) {
      var meta = PAGE_META[pageKey][isZh ? "zh" : "en"];
      document.title = meta.title;
      var descEl = document.querySelector('meta[name="description"]');
      if (descEl) descEl.setAttribute("content", meta.desc);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el._enText === undefined) el._enText = el.textContent;
      var key = el.getAttribute("data-i18n");
      el.textContent = (isZh && ZH[key] !== undefined) ? ZH[key] : el._enText;
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      if (el._enHtml === undefined) el._enHtml = el.innerHTML;
      var key = el.getAttribute("data-i18n-html");
      el.innerHTML = (isZh && ZH[key] !== undefined) ? ZH[key] : el._enHtml;
    });

    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.textContent = isZh ? "EN" : "中文";
      var label = isZh ? "Switch to English" : "切换为中文";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    }

    window.dispatchEvent(new CustomEvent("kangkai-lang-change", { detail: { lang: isZh ? "zh" : "en", user: Boolean(isUserToggle) } }));
  }

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("langToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        applyLang(getLang() === "zh" ? "en" : "zh", true);
      });
    }
    applyLang(getLang(), false);
  });
})();
