import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import SimpleChatbot from '@site/src/components/SimpleChatbot/SimpleChatbot';
import styles from './index.module.css';

const HomepageHeader = () => {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <h1 className={clsx('hero__title', styles.mainTitle)}>
          {siteConfig.title}
        </h1>
        <p className={clsx('hero__subtitle', styles.subtitle)}>
          {siteConfig.tagline}
        </p>
        <div className={styles.stats}>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>4</span>
            <span className={styles.statLabel}>Modules</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>12</span>
            <span className={styles.statLabel}>Chapters</span>
          </div>
          <div className={styles.statItem}>
            <span className={styles.statNumber}>∞</span>
            <span className={styles.statLabel}>Possibilities</span>
          </div>
        </div>
        <div className={styles.buttons}>
          <Link
            className={clsx('button button--secondary button--lg', styles.button)}
            to="/docs/module-1-ros2/fundamentals">
            Start Reading
          </Link>
          <Link
            className={clsx('button button--primary button--lg', styles.button)}
            to="/docs/intro">
            Table of Contents
          </Link>
        </div>
      </div>
    </header>
  );
};

const BookOverview = () => {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.overviewGrid}>
          <div className={styles.overviewItem}>
            <h3 className={styles.overviewTitle}>🎯 For</h3>
            <p className={styles.overviewText}>
              Robotics engineers, AI researchers, and computer science students
              interested in cutting-edge humanoid robotics and AI integration.
            </p>
          </div>
          <div className={styles.overviewItem}>
            <h3 className={styles.overviewTitle}>🛠️ Tools</h3>
            <p className={styles.overviewText}>
              ROS 2, NVIDIA Isaac, Gazebo, Unity, Whisper, Large Language Models,
              and state-of-the-art perception and navigation frameworks.
            </p>
          </div>
          <div className={styles.overviewItem}>
            <h3 className={styles.overviewTitle}>🏆 Outcomes</h3>
            <p className={styles.overviewText}>
              Build autonomous humanoid robots capable of natural language interaction,
              complex manipulation, and intelligent decision-making.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const ModulesGrid = () => {
  const modules = [
    {
      id: 1,
      title: 'Module 1 — ROS 2 (Robotic Nervous System)',
      chapters: [
        { title: 'ROS2 Fundamentals', path: '/docs/module-1-ros2/fundamentals' },
        { title: 'URDF for Humanoids', path: '/docs/module-1-ros2/urdf' },
        { title: 'Python Agents controlling ROS', path: '/docs/module-1-ros2/python-agents' }
      ],
      description: 'Master the Robot Operating System fundamentals for building robust robotic applications.'
    },
    {
      id: 2,
      title: 'Module 2 — Digital Twin (Gazebo & Unity)',
      chapters: [
        { title: 'Gazebo Physics Simulation', path: '/docs/module-2-digital-twin/gazebo' },
        { title: 'Unity High-Fidelity Environments', path: '/docs/module-2-digital-twin/unity' },
        { title: 'Digital Twin Workflow', path: '/docs/module-2-digital-twin/simulation-workflow' }
      ],
      description: 'Create high-fidelity simulation environments for testing and training robots.'
    },
    {
      id: 3,
      title: 'Module 3 — NVIDIA Isaac Platform',
      chapters: [
        { title: 'Isaac Sim', path: '/docs/module-3-isaac/isaac-sim' },
        { title: 'Isaac ROS (Perception & Navigation)', path: '/docs/module-3-isaac/isaac-ros' },
        { title: 'Nav2 & Bipedal Path Planning', path: '/docs/module-3-isaac/nav2-bipedal' }
      ],
      description: 'Leverage NVIDIA\'s powerful AI and robotics platforms for advanced capabilities.'
    },
    {
      id: 4,
      title: 'Module 4 — Vision-Language-Action + Humanoid Robotics',
      chapters: [
        { title: 'Voice-to-Action with Whisper', path: '/docs/module-4-vla/voice-action' },
        { title: 'Cognitive Planning with LLMs', path: '/docs/module-4-vla/cognitive-planning' },
        { title: 'Final Capstone: Autonomous Humanoid', path: '/docs/module-4-vla/capstone' }
      ],
      description: 'Integrate AI, vision, and language for truly autonomous humanoid robots.'
    }
  ];

  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.sectionTitle}>📚 Course Modules</h2>
        <div className={styles.modulesGrid}>
          {modules.map((module) => (
            <div key={module.id} className={styles.moduleCard}>
              <div className={styles.moduleHeader}>
                <h3 className={styles.moduleTitle}>{module.title}</h3>
              </div>
              <p className={styles.moduleDescription}>{module.description}</p>
              <div className={styles.chaptersList}>
                <h4 className={styles.chaptersTitle}>Chapters:</h4>
                <ul className={styles.chapters}>
                  {module.chapters.map((chapter, index) => (
                    <li key={index} className={styles.chapterItem}>
                      <Link to={chapter.path} className={styles.chapterLink}>
                        {chapter.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CourseOutcomes = () => {
  const outcomes = [
    'Design and implement ROS 2-based robotic systems',
    'Create high-fidelity simulation environments using Gazebo and Unity',
    'Integrate NVIDIA Isaac for advanced perception and navigation',
    'Implement voice-to-action systems with Whisper and LLMs',
    'Build cognitive planning systems using Large Language Models',
    'Develop complete autonomous humanoid robot systems',
    'Master bipedal locomotion and path planning algorithms',
    'Integrate multimodal AI for natural human-robot interaction'
  ];

  return (
    <section className={styles.section}>
      <div className="container">
        <h2 className={styles.sectionTitle}>🏆 What You'll Achieve</h2>
        <div className={styles.outcomesGrid}>
          {outcomes.map((outcome, index) => (
            <div key={index} className={styles.outcomeItem}>
              <div className={styles.outcomeIcon}>✓</div>
              <span className={styles.outcomeText}>{outcome}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const CTASection = () => {
  return (
    <section className={styles.ctaSection}>
      <div className="container">
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Build the Future?</h2>
          <p className={styles.ctaSubtitle}>
            Start your journey into advanced humanoid robotics today
          </p>
          <div className={styles.ctaButtons}>
            <Link
              className={clsx('button button--secondary button--lg', styles.ctaButton)}
              to="/docs/module-1-ros2/fundamentals">
              Begin Learning
            </Link>
            <Link
              className={clsx('button button--primary button--outline button--lg', styles.ctaButton)}
              to="/docs/intro">
              Explore Content
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h4 className={styles.footerTitle}>Hackathon I</h4>
            <p className={styles.footerText}>
              Advanced Robotics Textbook
            </p>
          </div>
          <div className={styles.footerSection}>
            <h4 className={styles.footerTitle}>Resources</h4>
            <ul className={styles.footerLinks}>
              <li><Link to="/docs/intro" className={styles.footerLink}>Documentation</Link></li>
              <li><Link to="/docs/module-1-ros2/fundamentals" className={styles.footerLink}>Getting Started</Link></li>
            </ul>
          </div>
          <div className={styles.footerSection}>
            <h4 className={styles.footerTitle}>Connect</h4>
            <ul className={styles.footerLinks}>
              <li><a href="https://github.com" className={styles.footerLink}>GitHub</a></li>
              <li><a href="https://docusaurus.io" className={styles.footerLink}>Docusaurus</a></li>
            </ul>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <p className={styles.footerCopyright}>
            © {new Date().getFullYear()} Hackathon I Textbook. Built with Docusaurus.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="A comprehensive textbook on Physical AI & Humanoid Robotics">
      <HomepageHeader />
      <main>
        <BookOverview />
        <ModulesGrid />
        <CourseOutcomes />
        <div style={{ padding: '2rem 0' }}>
          <div className="container">
            <h2>Ask the AI Assistant</h2>
            <SimpleChatbot />
          </div>
        </div>
        <CTASection />
      </main>
      <Footer />
    </Layout>
  );
}