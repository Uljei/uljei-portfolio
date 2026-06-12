import React, { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDownRight,
  ArrowUpRight,
  Asterisk,
  Circle,
  Copy,
  Menu,
  X,
} from "lucide-react";
import "./styles.css";

const projects = [
  {
    id: "01",
    title: "Afterlight",
    type: "Digital Experience",
    year: "2026",
    color: "acid",
    description: "一个关于光线、声音与记忆的沉浸式网页实验。",
    tags: ["Creative Coding", "WebGL"],
  },
  {
    id: "02",
    title: "Soft Systems",
    type: "Visual Identity",
    year: "2025",
    color: "lavender",
    description: "为新型创意协作方式设计的一套柔软视觉语言。",
    tags: ["Identity", "Art Direction"],
  },
  {
    id: "03",
    title: "Index / 24",
    type: "Independent Archive",
    year: "2024",
    color: "orange",
    description: "收集日常视觉碎片，并重新组织成可浏览的私人档案。",
    tags: ["Editorial", "Photography"],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const spotlight = useRef(null);

  useEffect(() => {
    const moveSpotlight = (event) => {
      if (!spotlight.current) return;
      spotlight.current.style.transform = `translate(${event.clientX - 240}px, ${event.clientY - 240}px)`;
    };
    window.addEventListener("pointermove", moveSpotlight);
    return () => window.removeEventListener("pointermove", moveSpotlight);
  }, []);

  const copyEmail = async () => {
    await navigator.clipboard.writeText("hello@uljei.com");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="spotlight" ref={spotlight} aria-hidden="true" />

      <header className="nav shell">
        <a className="wordmark" href="#top" onClick={closeMenu}>
          ULJEI<span>®</span>
        </a>
        <button
          className="menu-button"
          aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#work" onClick={closeMenu}>作品</a>
          <a href="#about" onClick={closeMenu}>关于</a>
          <a href="#contact" onClick={closeMenu}>联系</a>
        </nav>
        <div className="availability">
          <i />
          OPEN TO COLLABORATE
        </div>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-kicker">
          <span>BASED ON THE INTERNET</span>
          <span>31°N, 121°E</span>
        </div>
        <h1>
          <span className="line line-one">I MAKE</span>
          <span className="line line-two">
            <em>ideas</em>
            <span>VISIBLE.</span>
          </span>
        </h1>
        <div className="hero-bottom">
          <p>
            独立创作者与设计工程师。游走在
            <strong> 设计、技术与文化 </strong>
            之间，把模糊的想法变成可以被感受的东西。
          </p>
          <a className="scroll-link" href="#work">
            SCROLL TO EXPLORE
            <ArrowDownRight size={18} />
          </a>
        </div>
        <div className="orb" aria-hidden="true">
          <span>MAKE IT</span>
          <span>MEMORABLE</span>
        </div>
      </section>

      <section className="marquee" aria-label="能力标签">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div className="marquee-content" key={group}>
              <span>DESIGN</span><Asterisk />
              <span>CODE</span><Asterisk />
              <span>DIRECTION</span><Asterisk />
              <span>EXPERIMENT</span><Asterisk />
            </div>
          ))}
        </div>
      </section>

      <section className="work shell" id="work">
        <div className="section-heading">
          <div>
            <span className="eyebrow">01 / SELECTED WORK</span>
            <h2>一些做过的事</h2>
          </div>
          <p>这里目前是示例项目。替换成你的真实作品、过程和结果，故事就开始了。</p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.id}>
              <div className={`project-visual ${project.color}`}>
                <div className="visual-grid" />
                <span className="project-number">{project.id}</span>
                <div className="visual-title">
                  {project.title.split(" ").map((word) => (
                    <span key={word}>{word}</span>
                  ))}
                </div>
                <ArrowUpRight className="project-arrow" />
              </div>
              <div className="project-meta">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <div className="meta-right">
                  <span>{project.type}</span>
                  <span>{project.year}</span>
                </div>
              </div>
              <div className="tags">
                {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="about" id="about">
        <div className="shell about-inner">
          <span className="eyebrow light">02 / ABOUT</span>
          <div className="about-copy">
            <p>
              我相信好的作品不只解决问题，
              <span>也应该留下某种余温。</span>
            </p>
          </div>
          <div className="about-grid">
            <div className="portrait" aria-label="个人照片占位区域">
              <div className="portrait-shape">
                <Circle />
                <span>YOUR<br />PHOTO<br />HERE</span>
              </div>
            </div>
            <div className="bio">
              <p>
                你好，我是 ULJEI。这个网站是我的线上工作台，存放完成的作品、
                尚未成形的实验，以及偶尔值得记住的观察。
              </p>
              <p>
                我关心数字产品、品牌体验和创意技术，也乐于和认真、有趣的人一起工作。
              </p>
              <div className="services">
                <span>WHAT I DO</span>
                <ul>
                  <li>Digital Product</li>
                  <li>Creative Development</li>
                  <li>Visual Direction</li>
                  <li>Brand Experience</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="contact shell" id="contact">
        <div className="contact-top">
          <span className="eyebrow">03 / CONTACT</span>
          <span>LET'S MAKE SOMETHING GOOD</span>
        </div>
        <h2>
          有个想法？
          <button onClick={copyEmail}>
            <span>{copied ? "已复制邮箱" : "聊聊看。"}</span>
            {copied ? <Copy size={30} /> : <ArrowUpRight size={34} />}
          </button>
        </h2>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} ULJEI</span>
          <div>
            <a href="https://github.com/" target="_blank" rel="noreferrer">GITHUB</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM</a>
            <a href="mailto:hello@uljei.com">EMAIL</a>
          </div>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
