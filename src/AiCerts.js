import './AiCerts.css';

// To add a certificate, copy one block and change the values.
const AI_CERTS = [
  {
    name: 'Claude Code in Action',
    provider: 'Claude Academy',
    domain: 'anthropic.com',
    rgb: '217,119,87',
    link: 'https://drive.google.com/file/d/1Pm75hyopnrAbtDifGv7hOUPoGGkGm-nz/view?usp=sharing',
  },
  {
    name: 'AI Foundations',
    provider: 'OpenAI',
    domain: 'openai.com',
    rgb: '16,163,127',
    id: '205098568',
    link: 'https://oaiacademy.credential.net/b8b38d3b-24e9-420a-9c6b-f6a56c387587',
  },
  {
    name: 'Aspiring AI Infrastructure Professional',
    provider: 'NVIDIA',
    domain: 'nvidia.com',
    rgb: '118,185,0',
    link: 'https://drive.google.com/file/d/1sURKoKvWZNzOc4Pt894y82ECmwvmnn99/view?usp=sharing',
  },
  {
    name: 'Introduction to AI Concepts',
    provider: 'Microsoft',
    domain: 'microsoft.com',
    rgb: '0,164,239',
    link: 'https://learn.microsoft.com/api/achievements/share/en-us/AbhishekBikkannavar-1317/HVRN6MT8?sharingId=91F02024492A78A2',
  },
];

export default function AiCerts() {
  return (
    <div className="certs-outer" id="ai-certs">
      <div className="certs-inner">
        <div className="sec-header reveal">
          <div className="sec-eyebrow">AI Learning</div>
          <h2 className="sec-title">AI <span className="hl">Certifications</span></h2>
        </div>

        <div className="certs-grid">
          {AI_CERTS.map(c => (
            <div className="cert-card reveal" key={c.name} style={{ '--cc': c.rgb }}>
              <div className="ai-logo">
                <img
                  src={`https://www.google.com/s2/favicons?domain=${c.domain}&sz=128`}
                  alt={`${c.provider} logo`}
                />
              </div>
              <span className="cert-yr">{c.provider}</span>
              <h3 className="cert-name">{c.name}</h3>
              {c.id && <p className="cert-desc">Completion ID: {c.id}</p>}
              <a href={c.link} target="_blank" rel="noopener noreferrer" className="cert-btn">
                View Certificate ↗
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}