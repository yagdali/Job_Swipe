import { useParams } from "react-router-dom";
import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import Select from 'react-select';

export default function ProfileDetails() {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [editUser, setEditUser] = useState({});
    const token = localStorage.getItem('token');
    const [loading, setLoading] = useState(true);

    const [allSkills, setAllSkills] = useState([]);        
    const [selectedSkills, setSelectedSkills] = useState([]); 

   
    // Alphabetically‑sorted skills
    const sortedSkills = useMemo(() => {
        return [...allSkills].sort((a, b) =>
            a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })
        );
    }, [allSkills]);


    // User
    useEffect(() => {
        if (!token) {
            console.error("No token found in localStorage");
            setLoading(false);
            return;
        }

        axios.get(`/api/users/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then(res => {
                setUser(res.data);
                setEditUser(res.data);
                // save user skill IDs
                setSelectedSkills(res.data.Skills?.map(s => s.id) || []);
                setLoading(false);
            })
            .catch(err => {
                console.error("Failed to fetch user:", err);
                setLoading(false);
            });
    }, [id, token]);

    // Skills list (for dropdown)
    useEffect(() => {
        axios.get('/api/skills', {
            headers: { Authorization: `Bearer ${token}` }
        })
            .then(res => {
                setAllSkills(res.data); 
            })
            .catch(err => {
                console.error("Failed to fetch skills:", err);
            });
    }, [token]);


    const handleChange = (e) => {
        setEditUser({
            ...editUser,
            [e.target.name]: e.target.value
        });
    };

    const handleSave = async () => {
        try {
            // update user basic info
            await axios.put(`/api/users/${id}`, editUser, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // update skills
            await axios.put(`/api/users/${id}/skills`, {
                skills: selectedSkills
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // reflect changes locally without extra fetch
            setUser({
                ...editUser,
                Skills: allSkills.filter(s => selectedSkills.includes(s.id))
            });

            setIsEditing(false);
        } catch (err) {
            console.error("Save error:", err);
        }
    };

    if (loading) return <div>Loading user data...</div>;
    if (!user) return <div>Failed to load user.</div>;

    return (
        <div className="home-container">
            <div className="profile-header">
                <h1>User Profile</h1>
                <h2>Profile Picture</h2>
                {user.image && <img src={user.image} alt={user.name} width="260" />}
                <h1>Name: {user.name}</h1>
                <p>Your user ID: {id}</p>
            </div>

            {isEditing ? (
                <>
                    <label>Name:</label>
                    <input type="text" name="name" value={editUser.name || ''} onChange={handleChange} />

                    <label>Email:</label>
                    <input type="text" name="email" value={editUser.email || ''} onChange={handleChange} />

                    <label>Phone:</label>
                    <input type="text" name="phone" value={editUser.phone || ''} onChange={handleChange} />

                    <label>Location:</label>
                    <input type="text" name="location" value={editUser.location || ''} onChange={handleChange} />

                    {/* Alphabetised Skills dropdown */}
                    <label>Skills:</label>
                    <Select
                        isMulti
                        options={sortedSkills.map(s => ({ value: s.id, label: s.name }))}
                        value={sortedSkills
                            .filter(s => selectedSkills.includes(s.id))
                            .map(s => ({ value: s.id, label: s.name }))}
                        onChange={(selected) => {
                            const ids = (selected || []).map(opt => opt.value);
                            setSelectedSkills(ids);
                        }}
                    />

                    <button className="save-btn" onClick={handleSave}>Save</button>
                </>
            ) : (
                <div className="profile-details">
                    <h2>Personal Information</h2>
                    <p>Email: {user.email}</p>
                    <p>Phone Number: {user.phone}</p>
                    <p>Location: {user.location}</p>

                    {/* Show skills */}
                    <div className="skills-list">
                        <h3>Skills:</h3>
                        <ul>
                            {user.Skills?.length
                                ? user.Skills.map(skill => <li key={skill.id}>{skill.name}</li>)
                                : <li>No skills</li>}
                        </ul>
                    </div>
                </div>
            )}

            <button className="edit-btn" onClick={() => setIsEditing(true)}>Edit</button>
        </div>
    );
}

