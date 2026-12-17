import { useEffect, useState } from 'react'

type Fact = {
  label: string
  value: string
}

type TimelineItem = {
  period: string
  title: string
  description: string
}

type Project = {
  year: string
  name: string
  description: string
  emphasis?: string
}

const facts: Fact[] = [
  {
    label: '出生',
    value:
      '1963 年 2 月 17 日，生于台湾（Encyclopaedia Britannica 记为台北，部分资料记为台南，两说并存）',
  },
  {
    label: '早年经历',
    value:
      '幼年随父母移居泰国曼谷；约 10 岁时因当地局势被送往美国读书，先后就读肯塔基州 Oneida Baptist Institute 与俄勒冈州 Aloha High School。15 岁参加全美乒乓球公开赛，获青年组双打季军（媒体整理）',
  },
  {
    label: '国籍 / 祖籍',
    value: '美国籍；祖籍浙江丽水青田（母系）',
  },
  {
    label: '现任职务',
    value:
      'NVIDIA 联合创始人、总裁兼首席执行官（1993 年至今）；2026-11-12 一度辞去总裁、CEO 与董事职务，2026-11-23 经董事会表决复职',
  },
  {
    label: '财富',
    value:
      '福布斯 2026-12-01 实时估算约 1,330 亿美元、全球第 14 位；同一机构 2026-03-01 年度榜为 1,540 亿美元、第 8 位（统计时点不同，数值会变动）',
  },
  {
    label: '持股',
    value: '直接持有 NVIDIA 约 8.12 亿股（2026-09-18 SEC 备案），约占 8% 表决权',
  },
  {
    label: '家庭',
    value:
      '妻子 Lori Mills（俄勒冈州立大学时期的实验室搭档），两个子女；堂姐 Lisa Su（AMD 董事长兼 CEO）',
  },
  {
    label: '主要荣誉',
    value:
      'IEEE 荣誉奖章（2026）、伊丽莎白女王工程奖（2025）、美国国家科学奖章（2026）、美国国家工程院院士（2024）、IEEE Founders Medal（2020）、VinFuture Prize（2024）、《时代》2025 年度人物（“AI 的缔造者”群体之一）',
  },
]

const recentEvents = [
  '11-08 董事会就相关报道成立由独立董事组成的调查委员会，并聘请前联邦检察官 Joon H. Kim 参与。',
  '11-12 黄仁勋辞去总裁、CEO 与董事职务；Colette Kress 任临时 CEO，Harvey C. Jones 出任 NVIDIA 首任董事长。',
  '11-17 财报电话会上，Jones 表示黄仁勋系主动辞职，原因是“个人行为与公司行为准则不一致”，董事会当时无意复职。',
  '11-23 董事会全票通过复职，称已听取美国政府高层的意见、不存在国家安全风险，独立调查继续，并新设国家安全与出口管制委员会。',
  '12-01 出席众议院外交事务委员会闭门作证（约 11–12 小时）；12-02 公司总法律顾问 Tim Teter 同场作证。',
  '12-03 出席参议院银行委员会公开听证会（“Protecting America\'s AI Advantage: Oversight of US Export Controls”）。',
  '12-09 众议院情报委员会主席要求其参加涉密听证，是否举行以官方记录为准（媒体转述）。',
  '背景：股价 2026 年内高点为 212.19 美元，至 11 月已从高点回落约 27%；相关报道与请愿（逾 18 万个签名）本身存在争议，此处只记录官方确认的事实，不复述传闻细节。',
]

const education: TimelineItem[] = [
  {
    period: '1984',
    title: '俄勒冈州立大学（Oregon State University）',
    description: '本科 · 电气工程学士',
  },
  {
    period: '1992',
    title: '斯坦福大学（Stanford University）',
    description: '硕士 · 电气工程硕士',
  },
]

const educationNotes = [
  '荣誉学位：俄勒冈州立大学（2009）、台湾大学（2020）。',
  '公益捐赠：向斯坦福大学捐赠 3,000 万美元，建成 Jen-Hsun Huang School of Engineering（2010 年落成）；向俄勒冈州立大学捐赠 5,000 万美元（2022-10-14 宣布），并计划五年内向 AI 工程累计投入 2 亿美元。',
  '基金会：Jen-Hsun & Lori Huang Foundation 成立于 2007 年，累计捐赠超 3.4 亿美元（含 2025 年 6 月追加的 6,000 万美元股票捐赠），2025 年底资产逾 120 亿美元（媒体整理）。',
]

const experience: TimelineItem[] = [
  {
    period: '1984–1985',
    title: 'AMD（超微半导体）',
    description: '微处理器设计工程师',
  },
  {
    period: '1985–1993',
    title: 'LSI Logic',
    description: '芯片设计负责人（Director）',
  },
  {
    period: '1993 至今',
    title: 'NVIDIA',
    description: '联合创始人、总裁兼 CEO（2026-11-12 辞任、11-23 复职）',
  },
]

const milestones = [
  "1993-02-17（30 岁生日当天）与 Chris Malachowsky、Curtis Priem 在圣何塞一家 Denny's 餐厅起步，初始资本 4 万美元，目标是做游戏图形芯片。",
  '1999-01-22 公司在纳斯达克上市；同年推出 GeForce 256，业界通常视其为第一款 GPU。',
  '2006 年推出 CUDA 并行计算平台与编程模型，把 GPU 从图形渲染推向通用并行计算，成为后续 AI 训练的基础设施。',
  '2012 年 NVIDIA GPU 用于训练 AlexNet；2016 年推出 DGX-1 深度学习超级计算机；2019 年以约 69 亿美元收购 Mellanox，补齐 NVLink / InfiniBand 互连。',
  '2024 年发布 Blackwell 架构。',
  '2025-10-29 公司市值突破 5 万亿美元（当日收盘 207.04 美元，约 5.03 万亿），为首家达到该体量的上市公司。',
  '2026 财年（截至 2026-01-31）营收 2,159.38 亿美元，同比增长 65%；GAAP 净利润 1,200.67 亿美元，摊薄每股收益 4.90 美元；数据中心业务 1,937 亿美元，同比增长 68%，占营收约 89.7%；全年向股东返还 411 亿美元；下一财年一季度指引约 780 亿美元。',
  '2026-03-16 GTC 2026（圣何塞）发布 Vera Rubin 全栈平台：七款芯片为 Vera CPU、Rubin GPU、NVLink 6、ConnectX-9 SuperNIC、BlueField-4 DPU、Spectrum-6 以太网交换机，以及新纳入的 Groq 3 LPU；另有五种机架级系统。（2026-02-25 财报时官方表述为六款芯片，加入 Groq 3 LPU 后为七款。）',
  'Rubin GPU 集成 3,360 亿晶体管、288GB HBM4、22TB/s 带宽、50 PFLOPS NVFP4 推理性能，2026 年下半年量产；NRVL72 机架达 3.6 EF FP4；Rubin Ultra 指向 2027 年，Feynman 指向 2028 年。',
  '官方口径：Rubin 相对 Blackwell 的推理吞吐/瓦最高提升 10 倍、每 token 成本降至十分之一，训练 MoE 模型所需 GPU 数量可减少到四分之一；会上 NVIDIA 把 Blackwell 与 Rubin 合计需求上调至 2027 年底前约 1 万亿美元（此前口径为 5,000 亿美元）。',
]

const projects: Project[] = [
  {
    year: '1999',
    name: 'GeForce 256 / GPU',
    description: '图形处理器产品线，开启并行计算路线',
  },
  {
    year: '2006',
    name: 'CUDA',
    description: '通用 GPU 计算平台与编程模型，NVIDIA 生态护城河的核心',
  },
  {
    year: '2016',
    name: 'DGX 系列',
    description: '面向深度学习的一体化 AI 超级计算机系统',
  },
  {
    year: '2016 起',
    name: 'TensorRT / Triton / NIM',
    description: '推理加速与模型服务栈，把 GPU 变成可直接部署的 AI 基础设施',
  },
  {
    year: '2024',
    name: 'Blackwell',
    description: '第五代 Tensor Core、NVFP4、NVLink-72，支撑万卡级训练',
  },
  {
    year: '2026',
    name: 'Vera Rubin',
    description: '七芯片全栈平台，官方口径为推理吞吐/瓦最高 10 倍、每 token 成本降至十分之一',
  },
  {
    year: '2026',
    name: 'Dynamo',
    description: '分布式推理服务框架，面向长上下文与大规模推理',
  },
  {
    year: '2026',
    name: 'AI 工厂（AI Factory）',
    description: '把数据中心重新定义为大规模生产 token 的系统',
  },
  {
    year: '2026',
    name: '物理 AI',
    description: 'Omniverse、Isaac、Cosmos 与自动驾驶平台组合，落到机器人与数字孪生',
  },
]

const collaborations: Project[] = [
  {
    year: '2019',
    name: 'Mellanox',
    description: '约 69 亿美元现金收购，奠定 NVLink / InfiniBand 互连基础',
  },
  {
    year: '2025-12-24',
    name: 'Groq',
    description:
      '达成非独家技术许可协议，并把联合创始人 Jonathan Ross（CEO）与 Sunny Madra（CTO）招入 NVIDIA；没有收购该公司，Groq 保持独立、Simon Edwards 继续任 CEO。Groq 3 LPU 随后被纳入 GTC 2026 平台。NVIDIA 现金流量表 FY2026 投资活动列有「Groq, Inc. 130.0 亿美元」',
    emphasis: '没有收购该公司',
  },
  {
    year: '2026-09-02',
    name: 'Hugging Face',
    description:
      '同意以约 129.3 亿美元收购（119 亿美元支付给股东 + 最多 10 亿美元员工留任股权），预计 2027 年上半年完成；美国司法部已就竞争影响问询（媒体转述路透社报道）',
  },
]

const ecosystem = [
  '开源项目：NeMo、TensorRT-LLM、Dynamo、Triton Inference Server、NCCL、CUTLASS、RAPIDS、Warp、PhysX、Newton Physics，以及开放 GPU 内核模块等。',
  '开放模型：Nemotron、Cosmos、Isaac GR00T、Alpamayo、BioNeMo、Earth-2 等。官方口径为 Hugging Face 上 650+ 开放模型、250+ 开放数据集，GitHub 上 1.4K+ 采用 OSI 认可许可的项目（数字随时间变化，未逐项独立核实）。',
  '上游贡献：Linux 内核、PyTorch（基金会成员）、Kubernetes（GPU device plugin、GPU Operator）、OpenUSD（与 Pixar 共同主导 AOUSD）、JAX、TensorFlow 等。',
  '社区组织：Nemotron Coalition、Cosmos Coalition、Open Secure AI Alliance 等。',
  '公共立场：与 Microsoft、Meta、Hugging Face、IBM 等 200+ 家机构联署《Open Weights and American AI Leadership》公开信，主张开放权重模型与 AI 基础设施（联署机构数为官方口径）。',
  '需要留意的张力：NVIDIA 同意收购 Hugging Face 后，开放生态叙事与商业关系之间的边界成为讨论焦点（媒体分析，非官方结论）。',
]

const LEAD_DATE = /^(\d{4}-\d{2}-\d{2}|\d{4}-\d{2}|\d{2}-\d{2}|\d{4}(?:\s*年|\s*财年)?)/

function renderLead(text: string) {
  const match = LEAD_DATE.exec(text)
  if (!match) {
    return text
  }
  return (
    <>
      <strong className="note__lead">{match[1]}</strong>
      {text.slice(match[1].length)}
    </>
  )
}

function renderLabeled(text: string) {
  const index = text.indexOf('：')
  if (index === -1) {
    return renderLead(text)
  }
  return (
    <>
      <strong className="note__label">{text.slice(0, index)}</strong>
      {text.slice(index)}
    </>
  )
}

function renderProjectDescription(project: Project) {
  if (!project.emphasis) {
    return project.description
  }
  const [before, after] = project.description.split(project.emphasis)
  return (
    <>
      {before}
      <strong className="project-card__emphasis">{project.emphasis}</strong>
      {after}
    </>
  )
}

function ProjectList({ items }: { items: Project[] }) {
  return (
    <ul className="project-list">
      {items.map((project) => (
        <li className="project-card" key={project.name}>
          <div className="project-card__meta">
            <span className="project-card__year">{project.year}</span>
            <h3 className="project-card__name">{project.name}</h3>
          </div>
          <p className="project-card__description">{renderProjectDescription(project)}</p>
        </li>
      ))}
    </ul>
  )
}

function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="timeline">
      {items.map((item) => (
        <li className="timeline__item" key={`${item.period}-${item.title}`}>
          <span className="timeline__period">{item.period}</span>
          <div className="timeline__body">
            <h3 className="timeline__title">{item.title}</h3>
            <p className="timeline__description">{item.description}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

function Notes({ items }: { items: string[] }) {
  return (
    <ul className="notes">
      {items.map((item) => (
        <li key={item}>{renderLabeled(item)}</li>
      ))}
    </ul>
  )
}

const navItems = [
  { id: 'intro', label: '黄仁勋' },
  { id: 'about', label: '基本信息' },
  { id: 'education', label: '教育' },
  { id: 'experience', label: '工作经历' },
  { id: 'projects', label: '项目与开源' },
]

function useActiveSection() {
  const [activeId, setActiveId] = useState(navItems[0].id)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const line = window.innerHeight * 0.3
      let current = navItems[0].id

      for (const item of navItems) {
        const node = document.getElementById(item.id)
        if (node && node.getBoundingClientRect().top <= line) {
          current = item.id
        }
      }

      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
        current = navItems[navItems.length - 1].id
      }

      setActiveId(current)
    }

    const onScroll = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)

    return () => {
      if (frame !== 0) {
        window.cancelAnimationFrame(frame)
      }
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return activeId
}

export default function App() {
  const activeId = useActiveSection()

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar__inner">
          <nav className="sidebar__nav" aria-label="章节导航">
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={activeId === item.id ? 'is-active' : undefined}
                    aria-current={activeId === item.id ? 'true' : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>

      <main className="wrapper">
        <section className="band band--intro" id="intro">
          <div className="inner">
            <header className="hero">
              <h1 className="hero__name">黄仁勋</h1>
              <p className="hero__alias">Jen-Hsun &quot;Jensen&quot; Huang</p>
              <p className="hero__intro">
                NVIDIA 联合创始人、总裁兼首席执行官（1993 年至今）。1963 年 2 月 17
                日生于台湾，祖籍浙江丽水青田；1984 年获俄勒冈州立大学电气工程学士学位，1992
                年获斯坦福大学电气工程硕士学位。
              </p>
              <a className="hero__action" href="#projects">
                查看项目
              </a>
            </header>
          </div>
        </section>

        <section className="band band--about" id="about" aria-labelledby="about-title">
          <div className="inner">
            <h2 className="section__title" id="about-title">
              基本信息
            </h2>
            <dl className="facts">
              {facts.map((fact) => (
                <div className="facts__row" key={fact.label}>
                  <dt className="facts__label">{fact.label}</dt>
                  <dd className="facts__value">{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div className="notes-block">
              <h3 className="notes-block__title">2026 年 11–12 月动态</h3>
              <p className="notes-block__caption">官方已确认的程序性事实</p>
              <Notes items={recentEvents} />
            </div>
          </div>
        </section>

        <section className="band band--education" id="education" aria-labelledby="education-title">
          <div className="inner">
            <h2 className="section__title" id="education-title">
              教育
            </h2>
            <Timeline items={education} />
            <Notes items={educationNotes} />
          </div>
        </section>

        <section
          className="band band--experience"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="inner">
            <h2 className="section__title" id="experience-title">
              工作经历
            </h2>
            <Timeline items={experience} />
            <h3 className="sub-title">关键节点</h3>
            <ul className="notes">
              {milestones.map((item) => (
                <li key={item}>{renderLead(item)}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="band band--projects" id="projects" aria-labelledby="projects-title">
          <div className="inner">
            <h2 className="section__title" id="projects-title">
              项目与开源
            </h2>

            <h3 className="sub-title">主导的技术项目</h3>
            <ProjectList items={projects} />

            <h3 className="sub-title">收购与外部合作</h3>
            <ProjectList items={collaborations} />

            <h3 className="sub-title">开源与生态</h3>
            <Notes items={ecosystem} />
          </div>
        </section>
      </main>

      <footer className="band band--footer">
        <div className="inner">
          <p className="footer__credit">
            视觉风格参考{' '}
            <a href="https://html5up.net/hyperspace" target="_blank" rel="noreferrer">
              Hyperspace by HTML5 UP
            </a>
            （CCA 3.0 许可）
          </p>
        </div>
      </footer>
    </div>
  )
}
