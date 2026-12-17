import "./About.css";

export default function About() {
  return (
    <section id="about" className="about-page fade-slide-in">
      <div className="hero-section">
        <div className="hero-left">
          <div className="hero-card">
            <div className="about-label">About</div>
            <div className="availability">
              <span aria-hidden="true" />
              Open to <strong>Internships and Graduate Opportunities</strong> in Dublin
            </div>
            <h1>Eoghan Sullivan</h1>
            <div className="hero-tag">Computer Science student at DCU</div>
            <div className="hero-bio">
              <p>
                I&apos;m a Computer Science student at DCU with industry
                experience in quality assurance (QA) and telecommunications,
                and a strong interest in AI, data and software engineering.
              </p>
              <p>
                At 1GLOBAL, I worked on SIM and eSIM testing for providers
                including Lidl Connect, Monzo Mobile, and Revolut. I tested
                mobile network services across iOS and Android, including APIs,
                eSIM provisioning, calls, SMS, and mobile data. I also
                investigated defects using Postman and Jira to help improve
                software quality.
              </p>
              <p>
                Alongside this, I&apos;ve developed projects in full-stack
                development, machine learning and systems programming. I enjoy
                solving technical problems and building practical solutions,
                particularly at the intersection of AI, data and quality
                engineering.
              </p>
            </div>
            <div className="hero-actions">
              <a className="btn-primary" href="#projects">Explore my projects <span aria-hidden="true">↗</span></a>
              <a className="btn-outline" href="/EoghanSullivan_CV.pdf?v=3" target="_blank" rel="noopener noreferrer">View CV</a>
            </div>
          </div>
        </div>

        <div className="hero-profile">
          <img
            src="/face.jpg"
            alt="Portrait of Eoghan Sullivan"
            className="hero-headshot"
          />
          <div className="social-links" role="group" aria-label="Social links">
            <a href="https://github.com/Eoghaning" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M12 .9A11.1 11.1 0 0 0 8.5 22.5c.6.1.8-.3.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.3-1.6-1.3-1.6-1-.7.1-.7.1-.7 1.1.1 1.6 1.2 1.6 1.2 1 .1.7 2.2 3.5 1.6.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.3-5.1-5.6 0-1.2.4-2.1 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10.5 10.5 0 0 1 5.4 0c2-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.7 1.1 2.9 0 4.3-2.6 5.3-5.1 5.6.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
            </a>
            <a href="https://www.linkedin.com/in/eoghanksullivan" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M5.2 3.5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6ZM3.7 8.5h3v12h-3zM9 8.5h2.9v1.6h.1a3.2 3.2 0 0 1 2.9-1.8c3.1 0 3.7 2 3.7 4.6v7.6h-3v-6.7c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5v6.8H9z" />
              </svg>
            </a>
            <a href="mailto:eoghansullivan.work@gmail.com" aria-label="Work email">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m4 7 8 6 8-6" />
              </svg>
            </a>
            <a href="https://gitlab.computing.dcu.ie/sullive4" target="_blank" rel="noopener noreferrer" aria-label="GitLab profile">
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="m23.6004 9.5927-.0337-.0862L20.3.9814a.851.851 0 0 0-.3362-.405.8748.8748 0 0 0-.9997.0539.8748.8748 0 0 0-.29.4399l-2.2055 6.748H7.5375l-2.2057-6.748a.8573.8573 0 0 0-.29-.4412.8748.8748 0 0 0-.9997-.0537.8585.8585 0 0 0-.3362.4049L.4332 9.5015l-.0325.0862a6.0657 6.0657 0 0 0 2.0119 7.0105l.0113.0087.03.0213 4.976 3.7264 2.462 1.8633 1.4995 1.1321a1.0085 1.0085 0 0 0 1.2197 0l1.4995-1.1321 2.4619-1.8633 5.006-3.7489.0125-.01a6.0682 6.0682 0 0 0 2.0094-7.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="about-facts" aria-label="Profile highlights">
        <div className="about-fact">
          <span>Based in</span>
          <strong>Dublin, Ireland</strong>
        </div>
        <div className="about-fact">
          <span>Studying</span>
          <strong>BSc Computer Science, Dublin City University</strong>
        </div>
        <div className="about-fact">
          <span>Graduating</span>
          <strong>2027 (expected)</strong>
        </div>
        <div className="about-fact">
          <span>Latest role</span>
          <strong>Mobile Network Testing Intern, 1GLOBAL (2026)</strong>
        </div>
      </div>
    </section>
  );
}