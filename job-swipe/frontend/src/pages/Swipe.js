// src/pages/Swipe.js
import { useParams } from "react-router-dom";
import React, { useState, useEffect } from "react";
import axios from "axios";

/*  helpers */

// normalise a skill → lowercase, single-spaced string
const norm = (v) =>
  (typeof v === "string" ? v : v?.name || v?.skill || v?.skillName || "")
    .toString()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

// Fisher–Yates (for randomness after relevant skills)
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// extract job.skillsRequired no matter the format
const extractJobSkills = (job) => {
  let raw = job.skillsRequired ?? [];
  if (typeof raw === "string") {
    try {
      raw = JSON.parse(raw);           
    } catch {
      raw = raw.split(",");            
    }
  }
  if (!Array.isArray(raw)) return [];
  return raw.map(norm).filter(Boolean);
};

// bucket by overlap, shuffle inside buckets, concat
const orderJobs = (jobs, userSkillList) => {
  if (!userSkillList.length) return shuffle(jobs);

  const userSet = new Set(userSkillList);
  const buckets = new Map();

  jobs.forEach((job) => {
    const overlap = extractJobSkills(job).filter((s) => userSet.has(s)).length;
    if (!buckets.has(overlap)) buckets.set(overlap, []);
    buckets.get(overlap).push(job);
  });

  return [...buckets.keys()]
    .sort((a, b) => b - a)
    .flatMap((k) => shuffle(buckets.get(k)));
};

export default function Swipe() {
  const { id: userId } = useParams();


  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentJobIndex, setCurrentJobIndex] = useState(0);
  const [swipeClass, setSwipeClass] = useState("");
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [feedback, setFeedback] = useState({ message: "", type: "" });
  const minSwipeDistance = 50;

  /*  fetch skills + jobs together  */
  useEffect(() => {
    (async () => {
      setLoading(true);
      setError(null);

      try {
        const token = localStorage.getItem("token");

        // fetch in parallel
        const [skillRes, jobRes] = await Promise.all([
          axios.get(`http://localhost:4000/api/users/${userId}`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
          axios.get("http://localhost:4000/api/jobs", {
            headers: { Authorization: `Bearer ${token}` },
            params: { userId },
          }),
        ]);

        console.log("👤 full user payload:", skillRes.data);

        /* ----- FLEXIBLE SKILL EXTRACTION ----- */
        // Support capital "Skills", lowercase "skills", nested user.skills,
        // or profileSkills. Can be array, JSON string, or comma string.
        const rawSkills =
          skillRes.data.Skills ??               
          skillRes.data.skills ??
          skillRes.data.user?.skills ??
          skillRes.data.profileSkills ??
          [];

        const skillsArray =
          typeof rawSkills === "string"
            ? rawSkills.split(",")
            : rawSkills;

        // if array of objects → pick .name ; otherwise leave string
        const userSkillList = Array.isArray(skillsArray)
          ? skillsArray
              .map((s) => (typeof s === "object" ? s.name : s))
              .map(norm)
              .filter(Boolean)
          : [];

        console.log("👤 userSkills:", userSkillList);

        const ordered = orderJobs(jobRes.data, userSkillList);
        setJobs(ordered);

        
        console.table(
          ordered.map((j) => ({
            id: j.id,
            title: j.jobTitle,
            overlap: extractJobSkills(j).filter((s) =>
              new Set(userSkillList).has(s)
            ).length,
          }))
        );
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to load jobs. Please try again.");
      } finally {
        setLoading(false);
      }
    })();
  }, [userId]);

  const currentJob = jobs[currentJobIndex];

  /* swipe helpers */
  const moveToNextJob = () => {
    setTimeout(() => {
      setSwipeClass("");
      if (currentJobIndex < jobs.length - 1) {
        setCurrentJobIndex((i) => i + 1);
      }
    }, 500);
    setTimeout(() => setFeedback({ message: "", type: "" }), 3000);
  };

  const handleApply = async () => {
    if (!currentJob) return;

    const token = localStorage.getItem("token");
    if (!token) {
      setFeedback({ message: "You must be logged in to apply", type: "error" });
      return;
    }

    try {
      await axios.post(
        "http://localhost:4000/api/applications",
        { jobId: currentJob.id, status: "applied" },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setFeedback({ message: "You applied for the job! " + currentJob.jobTitle + " @ " + currentJob.jobBoss, type: "success" });
    } catch (err) {
      const c = err.response?.status;
      if (c === 409)
        setFeedback({ message: "You already applied.", type: "info" });
      else if (c === 401 || c === 403)
        setFeedback({
          message: "Authentication error—please log in again.",
          type: "error",
        });
      else {
        console.error("Error applying:", err);
        setFeedback({ message: "Error applying to job.", type: "error" });
      }
    }

    setSwipeClass("swipe-right");
    moveToNextJob();
  };

  const handleReject = () => {
    if (!currentJob) return;
    setFeedback({ message: "You rejected the job: " + currentJob.jobTitle + " @ " + currentJob.jobBoss, type: "error" });
    setSwipeClass("swipe-left");
    moveToNextJob();
  };

  const handleSwipe = () => {
    if (touchStart === null || touchEnd === null) return;
    const dx = touchStart - touchEnd;
    if (dx > minSwipeDistance) handleReject();
    if (dx < -minSwipeDistance) handleApply();
    setTouchStart(null);
    setTouchEnd(null);
  };

  /* ───── render ───── */
  if (loading) return <div className="loading-message">Loading jobs...</div>;

  if (error)
    return (
      <div className="home-container">
        <h2>{error}</h2>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );

  if (!currentJob)
    return (
      <div className="home-container">
        <div className="no-more-jobs">
          <h2>No more jobs! Come back soon for more swipes.</h2>
        </div>
      </div>
    );

  return (
    <div
      className={`swipe-container ${swipeClass}`}
      onTouchStart={(e) => setTouchStart(e.touches[0].clientX)}
      onTouchMove={(e) => setTouchEnd(e.touches[0].clientX)}
      onTouchEnd={handleSwipe}
      onMouseDown={(e) => setTouchStart(e.clientX)}
      onMouseMove={(e) => touchStart !== null && setTouchEnd(e.clientX)}
      onMouseUp={handleSwipe}
    >
      {/* --- image --- */}
      <div className="job_img">
        <img
          src={currentJob.imageUrl || "/default-job-image.png"}
          alt={currentJob.jobTitle}
          width="400"
        />
      </div>

      {/* --- title / description --- */}
      <div className="job_name">
        <h1>Job Title: {currentJob.jobTitle}</h1>
      </div>

      <div className="job_description">
        <p>
          <strong>Description:</strong> {currentJob.jobDescription}
        </p>
      </div>

      {/* --- employer info --- */}
      <div className="job_boss">
        <h2>Meet the Employer:</h2>
        <h3> <i> {currentJob.jobBoss} </i></h3>
        <div className="job_description">
          <p>
            <strong>Company Bio:</strong> {currentJob.jobStory}
          </p>
        </div>
      </div>

      {/* --- skills --- */}
      <div className="skills-list">
        <h3>Required Skills:</h3>
        <ul>
          {extractJobSkills(currentJob).map((skill, i) => (
            <li key={i} className="skill-item">
              {skill}
            </li>
          ))}
        </ul>
      </div>

      {/* --- buttons --- */}
      <span className="rowLine">
        <button id="apply_button" className="job button" onClick={handleApply}>
          Apply
        </button>
        <button id="reject_button" className="job button" onClick={handleReject}>
          Reject
        </button>
      </span>

      {/* feedback */}

      <div className="feedback-popup">
          {feedback.message && (
            <p className={`feedback ${feedback.type}`}>{feedback.message} </p>
          )}
      </div>
      

    </div>
  );
}

