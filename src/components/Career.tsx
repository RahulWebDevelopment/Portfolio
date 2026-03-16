import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My education <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Business Administration</h4>
                <h5>United International University (UIU)</h5>
              </div>
              <h3>Spring 2028</h3>
            </div>
            <p>
              Courses include Computer Applications, Business Communication,
              Business Analytics and Public Relations, Organizational Behavior,
              Principles of management, financial management, management Accounting.
              Current CGPA: 2.95 out of 4.00
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Higher Secondary Certificate (HSC)</h4>
                <h5>Dhaka Commerce College, Dhaka Board</h5>
              </div>
              <h3>HSC</h3>
            </div>
            <p>
              Business Studies Group. <br />
              GPA: 4.33 out of 5.00
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Secondary School Certificate (SSC)</h4>
                <h5>Noapara, Shankarpasha Govt. High School, Jessore Board</h5>
              </div>
              <h3>SSC</h3>
            </div>
            <p>
              Business Studies Group. <br />
              GPA: 4.11 out of 5.00
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
