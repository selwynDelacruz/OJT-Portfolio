import { useScrollAnimation } from '../hooks/useScrollAnimation';
import './Internship.css';

const Internship = () => {
  const [titleRef, titleVisible] = useScrollAnimation({ threshold: 0.3 });
  const [companyRef, companyVisible] = useScrollAnimation({ threshold: 0.3 });
  const [jobRef, jobVisible] = useScrollAnimation({ threshold: 0.3 });

  return (
    <section id="internship" className="internship">
      <div className="internship-container">
        <h2 ref={titleRef} className={`section-title ${titleVisible ? 'animate-in' : ''}`}>Internship Information</h2>
        
        <div className="internship-content">
          <div className="company-info">
            <div ref={companyRef} className={`info-card ${companyVisible ? 'animate-in' : ''}`}>
              <h3>Company/Organization Details</h3>
              <div className="detail-item">
                <span className="detail-label">Organization:</span>
                <span className="detail-value">Valenzuela City Library</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Location:</span>
                <span className="detail-value">Valenzuela City, Metro Manila</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Duration:</span>
                <span className="detail-value">June 2025 - November 2025 (6 months)</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Position:</span>
                <span className="detail-value">Creative Intern</span>
              </div>
            </div>
          </div>

          <div className="job-description">
            <div ref={jobRef} className={`info-card ${jobVisible ? 'animate-in' : ''}`}>
              <h3>Job Description / Assigned Tasks</h3>
              <p className="job-intro">
                As a Creative Intern at Valenzuela City Library, I was responsible for
                designing various promotional and informational materials to support the
                library's programs and community engagement initiatives.
              </p>
              
              <h4>Key Responsibilities:</h4>
              <ul className="tasks-list">
                <li>
                  <strong>Pubmats Design:</strong> Created eye-catching promotional materials
                  for library events, programs, and announcements
                </li>
                <li>
                  <strong>Social Media Graphics:</strong> Designed engaging posts and stories
                  for the library's social media platforms to increase community engagement
                </li>
                <li>
                  <strong>Poster Design:</strong> Developed informational and promotional
                  posters for various library initiatives and reading programs
                </li>
                <li>
                  <strong>Booklet Design:</strong> Designed and laid out booklets for library
                  guides, event programs, and informational materials
                </li>
                <li>
                  <strong>Announcement Materials:</strong> Created clear and visually appealing
                  announcement posters for library updates and notices
                </li>
                <li>
                  <strong>Brand Consistency:</strong> Ensured all designs adhered to the
                  library's visual identity and branding guidelines
                </li>
                <li>
                  <strong>Collaboration:</strong> Worked closely with library staff to
                  understand requirements and deliver designs that met their needs
                </li>
              </ul>

              <div className="achievements">
                <h4>Key Achievements:</h4>
                <ul>
                  <li>Successfully completed over 50+ design projects during the internship period</li>
                  <li>Improved library's social media visual presence and engagement</li>
                  <li>Received positive feedback from library staff and management</li>
                  <li>Developed a comprehensive design portfolio showcasing diverse creative work</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Internship;
