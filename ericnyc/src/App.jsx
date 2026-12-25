import React from 'react';
import { Container, Row, Col, Button, Badge } from 'reactstrap';
import './App.css';

// Data arrays so you can easily swap in your real dates, links, and certs
const FEATURED_PROJECTS = [
  {
    id: 'timeczar',
    title: 'TimeCzar',
    subtitle: 'Full-Stack Pomodoro & Analytics App',
    description:
      'Re-architected a legacy LAMP app into a containerized React, PHP, and MySQL stack on Linode, optimizing relational queries and designing a Constructivist mobile-first UI.',
    tags: ['React', 'PHP', 'MySQL', 'Docker', 'UX Design'],
    link: '#timeczar',
  },
  {
    id: 'uxscouts',
    title: 'UX Scouts',
    subtitle: 'UX Consultancy & Rapid Prototyping Studio',
    description:
      'Founded and built a product design studio delivering user research, wireframes, usability testing, and interactive Figma prototypes for digital products.',
    tags: ['UX Research', 'Wireframing', 'Prototyping', 'Front-End'],
    link: 'https://uxscouts.com',
  },
  {
    id: 'modesformods',
    title: 'Modes for Mods',
    subtitle: 'Paywall-Free Political Journalism Platform',
    description:
      'Designed and engineered a fast, distraction-free editorial news platform focused on accessible civic reporting without subscription barriers or lifestyle clutter.',
    tags: ['React', 'Vite', 'Cloudflare Pages', 'Editorial UX'],
    link: 'https://modesformods.com',
  },
  {
    id: 'trumplex',
    title: 'Trumplex',
    subtitle: 'Public Legal & Accountability Archive',
    description:
      'Structured database and editorial platform cataloging legal arguments, public records, and political accountability documentation.',
    tags: ['Information Architecture', 'Database Design', 'Full-Stack'],
    link: 'https://trumplex.com',
  },
];

const CREDENTIALS = [
  {
    title: 'Meta Full-Stack Engineer Certificate',
    issuer: 'Coursera / Meta',
    detail: 'End-to-end web architecture, back-end APIs, databases, and deployment.',
  },
  {
    title: 'Meta Front-End Developer Certificate',
    issuer: 'Coursera / Meta',
    detail: 'Responsive UI engineering, React component architecture, and accessibility.',
  },
  {
    title: 'Meta APIs Certificate',
    issuer: 'Coursera / Meta',
    detail: 'RESTful API design, authentication, data serialization, and integration.',
  },
  {
    title: 'Google UX Design Certificate',
    issuer: 'Coursera / Google',
    detail: 'User research, wireframing, prototyping, and iterative usability testing.',
  },
  {
    title: 'College Degree (Update with Your Degree)',
    issuer: 'University / Institution Name',
    detail: 'B.A. / B.S. — Add your major, graduation year, or notable honors here.',
  },
  {
    title: 'Additional Coursework / Certification',
    issuer: 'Institution / Platform',
    detail: 'Add any additional specialization, Linux/Cloud training, or degree.',
  },
];

function ProjectPair({ items }) {
  return (
    <Row className="g-4 my-3">
      {items.map((project) => (
        <Col xs={12} md={6} key={project.id}>
          <div className="d-flex align-items-start gap-3 p-3 border rounded bg-white h-100 shadow-sm">
            {/* Smaller square project thumbnail matching your wireframe */}
            <div className="project-thumb flex-shrink-0 rounded bg-secondary-subtle d-flex align-items-center justify-content-center text-muted fw-semibold">
              IMG
            </div>
            <div>
              <h5 className="mb-1 fw-bold">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-decoration-none text-dark"
                >
                  {project.title}
                </a>
              </h5>
              <div className="text-muted small fw-semibold mb-2">{project.subtitle}</div>
              <p className="small text-secondary mb-2">{project.description}</p>
              <div className="d-flex flex-wrap gap-1">
                {project.tags.map((tag) => (
                  <Badge color="light" text="dark" className="border" key={tag}>
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </Col>
      ))}
    </Row>
  );
}
export default function App() {
  return (
    <div className="bg-light min-vh-100 py-4 py-md-5">
      <Container style={{ maxWidth: '960px' }}>
        {/* ================= HERO SECTION (Matches Green -> Red -> Blue Nested Wireframe) ================= */}
        <section className="bg-white border rounded p-3 p-md-4 mb-5 shadow-sm">
          {/* Green Box: Outer Row */}
          <Row className="g-4 align-items-center">
            {/* Left Column: Big Square Headshot */}
            <Col xs={12} md={4} className="text-center">
              <div className="headshot-box mx-auto rounded bg-secondary-subtle d-flex align-items-center justify-content-center text-muted fw-semibold">
                {/* Replace this div with: <img src="/headshot.jpg" alt="Eric Linder" className="img-fluid rounded" /> */}
                HEADSHOT (1:1)
              </div>
            </Col>

            {/* Right Column: Red Box (Nested Rows & Columns) */}
            <Col xs={12} md={8}>
              {/* Top Nested Row: Two Blue Boxes side-by-side on desktop, stacked on mobile */}
              <Row className="g-3 pb-3 mb-3 border-bottom align-items-start">
                {/* Left Blue Box: Name, Role & Core Value Prop */}
                <Col xs={12} md={7} className="text-center text-md-start">
                  <h1 className="h2 fw-bold mb-1">Eric Linder</h1>
                  <p className="text-primary fw-semibold mb-2">
                    Full-Stack Web Developer &amp; UX Designer
                  </p>
                  <p className="small text-muted mb-0">
                    New York City &bull; React, PHP, MySQL, Docker &amp; Human-Centered Design
                  </p>
                </Col>

                {/* Right Blue Box: Contact & Quick Links */}
                <Col xs={12} md={5} className="text-center text-md-end">
                  <div className="d-flex flex-column gap-2 align-items-center align-items-md-end">
                    <Button color="dark" size="sm" href="mailto:eric@eric-nyc.com" className="w-100">
                      Email Eric
                    </Button>
                    <Button
                      color="outline-secondary"
                      size="sm"
                      href="/Eric-Linder-Resume.pdf"
                      target="_blank"
                      className="w-100"
                    >
                      Download PDF Resume
                    </Button>
                    <div className="small text-muted mt-1">
                      <a
                        href="https://github.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-decoration-none me-2"
                      >
                        GitHub
                      </a>
                      &bull;
                      <a
                        href="https://uxscouts.com"
                        target="_blank"
                        rel="noreferrer"
                        className="text-decoration-none ms-2"
                      >
                        UX Scouts
                      </a>
                    </div>
                  </div>
                </Col>
              </Row>

              {/* Bottom of Red Box: Full-width Bio Summary */}
              <Row>
                <Col xs={12} className="text-center text-md-start">
                  <p className="mb-0 text-secondary">
                    Seasoned web developer and certified UX designer bridging clean front-end
                    interfaces with rock-solid back-end architecture. Experienced in taking
                    products from initial user research and wireframes to containerized React,
                    PHP, and MySQL deployments.
                  </p>
                </Col>
              </Row>
            </Col>
          </Row>
        </section>

        {/* ================= EXPERIENCE & FEATURED PROJECTS ================= */}
        <section className="mb-5">
          <h2 className="h4 fw-bold border-bottom pb-2 mb-4">Experience &amp; Selected Work</h2>

          {/* Experience Block 1 */}
          <div className="mb-4">
            <div className="d-flex flex-column flex-md-row justify-content-between">
              <h3 className="h5 fw-bold mb-0">Founder &amp; Lead UX / Full-Stack Developer</h3>
              <span className="text-muted small">2023 – Present &bull; New York, NY</span>
            </div>
            <div className="text-primary small fw-semibold mb-2">
              UX Scouts &amp; Independent Product Studio
            </div>
            <p className="text-secondary">
              Architecting, designing, and shipping full-stack web applications and rapid UX
              prototypes. Focused on responsive React front ends, relational MySQL optimization,
              Dockerized workflows, and streamlined Cloudflare edge deployments.
            </p>
          </div>

          {/* Project Pair 1 (Matches first 2-column project row in wireframe) */}
          <ProjectPair items={FEATURED_PROJECTS.slice(0, 2)} />

          {/* Experience Block 2 */}
          <div className="mt-5 mb-4">
            <div className="d-flex flex-column flex-md-row justify-content-between">
              <h3 className="h5 fw-bold mb-0">Web Developer &amp; Digital Product Builder</h3>
              <span className="text-muted small">Previous Experience &bull; NYC &amp; Norway</span>
            </div>
            <div className="text-primary small fw-semibold mb-2">
              Full-Stack Web Engineering &amp; Editorial Systems
            </div>
            <p className="text-secondary">
              Built and maintained custom LAMP and modern JavaScript web applications, database
              schemas, and high-readability editorial platforms with a focus on speed, clarity,
              and zero-friction user experiences.
            </p>
          </div>

          {/* Project Pair 2 (Matches second 2-column project row in wireframe) */}
          <ProjectPair items={FEATURED_PROJECTS.slice(2, 4)} />
        </section>

        {/* ================= CURRICULUM VITAE: CERTIFICATIONS & EDUCATION ================= */}
        <section className="mb-5">
          <h2 className="h4 fw-bold border-bottom pb-2 mb-4">Certifications &amp; Education</h2>

          {/* 2-column grid on desktop (md=6), 1-column stack on mobile (xs=12) */}
          <Row className="g-3">
            {CREDENTIALS.map((item, idx) => (
              <Col xs={12} md={6} key={idx}>
                <div className="d-flex align-items-start gap-3 p-3 bg-white border rounded h-100">
                  <div className="cert-badge flex-shrink-0 rounded bg-dark text-white d-flex align-items-center justify-content-center fw-bold">
                    {idx + 1}
                  </div>
                  <div>
                    <h6 className="fw-bold mb-1">{item.title}</h6>
                    <div className="small text-primary fw-semibold mb-1">{item.issuer}</div>
                    <p className="small text-secondary mb-0">{item.detail}</p>
                  </div>
                </div>
              </Col>
            ))}
          </Row>
        </section>

        {/* ================= FOOTER ================= */}
        <footer className="text-center text-muted small pt-4 border-top">
          <p className="mb-1">Not on Social Media &bull; Direct inquiries via email</p>
          <p className="mb-0">&copy; {new Date().getFullYear()} Eric Linder. All rights reserved.</p>
        </footer>
      </Container>
    </div>
  );
}
