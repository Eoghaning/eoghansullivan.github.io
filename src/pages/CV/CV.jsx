import "./CV.css";

export default function CV() {
  return (
    <section id="cv" className="page-section fade-slide-in">
      <div className="page-inner">
        <div className="section-header cv-header">
          <div>
            <h1>CV</h1>
            <div className="cv-header-actions">
              <a href="/EoghanSullivan_CV.pdf?v=4" target="_blank" rel="noopener noreferrer" className="btn-outline">
                Open PDF ↗
              </a>
              <a href="/EoghanSullivan_CV.pdf?v=4" download className="btn-primary">
                Download CV ↓
              </a>
            </div>
          </div>
        </div>

        <div className="cv-block">
          <h3 className="cv-block-title">Education &amp; Technical Experience</h3>
          <div className="cv-item cv-edu-row">
            <div className="cv-timeline-date">
              <span>Education</span>
              <strong>September 2023 – May/June 2027 (expected)</strong>
            </div>
            <div className="cv-edu-text">
              <div className="cv-item-title">BSc Computer Science</div>
              <div className="cv-item-sub">Dublin City University (DCU)</div>
              <ul className="cv-bullets">
                <li><strong>Expected 4th Year Grade:</strong> 2:1</li>
                <li><strong>3rd Year Average:</strong> 2:1 (Second Class Honours, Upper Division)</li>
              </ul>
            </div>
            <img src="/I1.png" alt="DCU" className="cv-edu-img" />
          </div>
          <div className="cv-divider">________________________________________________________________________</div>
          <div className="cv-item cv-exp-row">
            <div className="cv-timeline-date">
              <span>Experience</span>
              <strong>May 2026 – November 2026</strong>
            </div>
            <div className="cv-exp-header">
              <div className="cv-item-title">Mobile Network Testing Intern</div>
              <div className="cv-item-sub">1GLOBAL | Dublin, Ireland</div>
            </div>
            <img src="/1G22.jpg" alt="1GLOBAL" className="cv-exp-img" />
            <ul className="cv-bullets">
              <li>Contributed to the pre-launch validation of <strong>Lidl Connect Ireland</strong>, launched in October 2026, performing functional, regression, exploratory and interoperability testing across physical iOS and Android devices.</li>
              <li>Worked across three MVNO projects: <strong>Lidl Connect Ireland, Monzo Mobile UK and Revolut Mobile Germany</strong>, testing SIM/eSIM provisioning, activation, QR activation, eSIM swaps, APN configuration, network registration, roaming and international number porting.</li>
              <li>Validated telecommunications services including voice calls, SMS, mobile data, voicemail, call forwarding, conference calling, call barring, tethering and OTP verification.</li>
              <li>Conducted cross-operator testing across Lidl Connect, Monzo Mobile, Revolut Mobile, Tesco Mobile, Eir, Vodafone and Three, assessing voice, SMS, data connectivity, roaming and network interoperability.</li>
              <li>Participated in international field testing in <strong>Belfast, Northern Ireland</strong>, carrying out real-world mobile network tests for Monzo Mobile.</li>
              <li>Used <strong>Postman</strong> to execute REST API requests, create test accounts, provision eSIMs and investigate provisioning issues, validating API responses and generated test data.</li>
              <li>Analysed <strong>OCS Call Detail Records (CDRs)</strong> to verify call, SMS and mobile data records against expected results, identifying discrepancies in service behaviour and billing records.</li>
              <li>Executed test cases, documented results and raised defects using <strong>Xray/Jira</strong>, performing retests and regression testing to verify fixes. Collaborated with QA, software and network engineers in an Agile environment.</li>
            </ul>
            <div className="cv-tags">
              {["JavaScript", "Postman", "Xray", "Jira", "Windows", "Mac", "Debugging", "Testing", "Problem Solving", "Agile", "Teamwork", "Communication", "Technical Documentation", "Adaptability", "Critical Thinking"].map(tag => (
                <span key={tag} className="cv-tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}