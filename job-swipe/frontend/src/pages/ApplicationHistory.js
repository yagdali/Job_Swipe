// src/pages/ApplicationHistory.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';

function ApplicationHistory({ userId }) {
  const [history, setHistory] = useState([]);
  const [error, setError] = useState([]);

  useEffect(() => {
    const sampleJobs = [
      {
        job_id: 'local-1',
        job_title: 'Frontend Developer Intern',
        company_name: 'Greenville Tech Solutions',
        date_applied: '2025-04-15',
        application_status: 'Pending',
        job_image: 'https://placehold.co/300x200', // Default placeholder image
      },
      {
        job_id: 'local-2',
        job_title: 'Data Analyst Assistant',
        company_name: 'NC DataWorks',
        date_applied: '2025-04-20',
        application_status: 'Interview Scheduled',
        job_image: 'https://placehold.co/300x200',
      },
      {
        job_id: 'local-3',
        job_title: 'Software QA Tester',
        company_name: 'Innovate Greenville',
        date_applied: '2025-04-22',
        application_status: 'Under Review',
        job_image: 'https://placehold.co/300x200',
      },
    ];

    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(
          `http://localhost:4000/api/applications/`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        );

        const apps = res.data;

        if (!apps.length) {
          setError([
            "You haven't applied to any jobs yet.",
            'Start swiping to find opportunities!',
            'Here are some local job ideas to consider:',
          ]);
          setHistory(sampleJobs);
        } else {
          const formatted = apps.map(app => ({
            job_id: app.jobId,
            job_title: app.Job?.jobTitle || 'N/A',
            company_name: app.Job?.jobBoss || 'N/A',
            date_applied: new Date(app.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            }),
            application_status: app.status,
            job_image: app.Job?.imageUrl|| 'https://placehold.co/300x200',
          }));
          setHistory(formatted);
        }
      } catch (err) {
        console.error('Axios error fetching history:', err);
        setError([
          "We couldn't load your history.",
          'Please try again later or start swiping!'
        ]);
        setHistory(sampleJobs);
      }
    };

    fetchHistory();
  }, [userId]);

  return (
    <div className="home-container">
      <h2 className="history-header">Your Application History</h2>

      {error.length > 0 && (
        <div className="error-text">
          {error.map((msg, idx) => (
            <p key={idx}>{msg}</p>
          ))}
        </div>
      )}

      <div className="history-list">
        {history.map((app) => (
          <div className="history-card" key={app.job_id}>
              <img 
                src={app.job_image}
                alt={`${app.company_name} job`}
                className="history-image"
                onError={e => e.target.src = 'https://placehold.co/100x80'}
              />
            <h3 className="job-title">{app.job_title}</h3>
            <p className="company-name">{app.company_name}</p>
            <p className="job-info">Applied On: {app.date_applied}</p>
            <p className="job-status">Status: {app.application_status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ApplicationHistory;
