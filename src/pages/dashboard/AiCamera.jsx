import React, { useState } from 'react';

const exercises = [
  { value: 'Squat',          label: 'Squat',          icon: 'fitness_center', muscles: 'Quads · Glutes · Core' },
  { value: 'Bicep Curl',     label: 'Bicep Curl',     icon: 'sports_gymnastics', muscles: 'Biceps · Forearms' },
  { value: 'Push-Up',        label: 'Push-Up',        icon: 'self_improvement', muscles: 'Chest · Triceps · Shoulders' },
  { value: 'Shoulder Press', label: 'Shoulder Press', icon: 'accessibility_new', muscles: 'Deltoids · Triceps' },
];

const AiCamera = () => {
  const [selectedExercise, setSelectedExercise] = useState('Squat');

  const current = exercises.find(e => e.value === selectedExercise);

  return (
    <div style={{ animation: 'fadeIn 0.6s ease-out', maxWidth: '1000px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>
          AI <span className="neon">Vision</span>
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          Select an exercise below to view its guide and tracking info.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) 300px', gap: '24px', alignItems: 'stretch' }}>

        {/* Placeholder Viewport */}
        <div
          className="preferences-card"
          style={{
            width: '100%',
            padding: '0',
            position: 'relative',
            overflow: 'hidden',
            minHeight: '420px',
            background: '#000',
            border: '2px solid var(--neon-green)',
            borderRadius: '16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '16px',
          }}
        >
          {/* Corner decorations */}
          <div style={{ position: 'absolute', top: 12, left: 12, width: 24, height: 24, borderTop: '3px solid #39ff14', borderLeft: '3px solid #39ff14', borderRadius: '3px 0 0 0' }} />
          <div style={{ position: 'absolute', top: 12, right: 12, width: 24, height: 24, borderTop: '3px solid #39ff14', borderRight: '3px solid #39ff14', borderRadius: '0 3px 0 0' }} />
          <div style={{ position: 'absolute', bottom: 12, left: 12, width: 24, height: 24, borderBottom: '3px solid #39ff14', borderLeft: '3px solid #39ff14', borderRadius: '0 0 0 3px' }} />
          <div style={{ position: 'absolute', bottom: 12, right: 12, width: 24, height: 24, borderBottom: '3px solid #39ff14', borderRight: '3px solid #39ff14', borderRadius: '0 0 3px 0' }} />

          <span className="material-symbols-outlined" style={{ fontSize: '72px', color: '#39ff14', opacity: 0.25 }}>
            {current.icon}
          </span>

          <div style={{ textAlign: 'center', padding: '0 24px' }}>
            <h2 style={{ fontSize: '1.6rem', fontWeight: '900', color: '#fff', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              {selectedExercise}
            </h2>
            <p style={{ color: '#9cba9c', fontSize: '13px', marginTop: '6px' }}>
              {current.muscles}
            </p>
          </div>

          {/* Static badge */}
          <div style={{
            position: 'absolute',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(57,255,20,0.12)',
            padding: '7px 22px',
            borderRadius: '20px',
            border: '1px solid #39ff14',
            color: '#39ff14',
            fontWeight: '700',
            fontSize: '13px',
            letterSpacing: '0.05em',
            whiteSpace: 'nowrap',
          }}>
            READY TO TRACK
          </div>

          {/* Top-left exercise tag */}
          <div style={{ position: 'absolute', top: 20, left: 20, background: 'rgba(0,0,0,0.6)', padding: '8px 18px', borderRadius: '12px', border: '1px solid #39ff14' }}>
            <div style={{ color: '#aaa', fontSize: '11px', fontWeight: 'bold' }}>EXERCISE</div>
            <div style={{ color: '#fff', fontSize: '20px', fontWeight: '900' }}>{selectedExercise.toUpperCase()}</div>
          </div>

          {/* Top-right reps tag */}
          <div style={{ position: 'absolute', top: 20, right: 20, background: 'rgba(0,0,0,0.6)', padding: '8px 26px', borderRadius: '12px', border: '1px solid #39ff14', textAlign: 'center' }}>
            <div style={{ color: '#aaa', fontSize: '11px', fontWeight: 'bold' }}>REPS</div>
            <div style={{ color: '#39ff14', fontSize: '38px', fontWeight: '900', lineHeight: 1 }}>—</div>
          </div>
        </div>

        {/* Controls Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Exercise selector */}
          <div className="preferences-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '15px' }}>Configuration</h3>
            <label className="form-label">Active Exercise</label>
            <select
              className="form-input"
              value={selectedExercise}
              onChange={(e) => setSelectedExercise(e.target.value)}
            >
              {exercises.map(ex => (
                <option key={ex.value} value={ex.value}>{ex.label}</option>
              ))}
            </select>
          </div>

          {/* Muscle info card */}
          <div className="preferences-card" style={{ background: 'rgba(57,255,20,0.04)', border: '1px solid rgba(57,255,20,0.2)' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '10px', color: '#39ff14' }}>Muscles Targeted</h3>
            <p style={{ color: '#ccc', fontSize: '14px', lineHeight: 1.6 }}>{current.muscles}</p>
          </div>

          {/* Tips card */}
          <div className="preferences-card" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid #222' }}>
            <h3 style={{ fontSize: '1rem', marginBottom: '10px' }}>Quick Tips</h3>
            <ul style={{ color: '#9cba9c', fontSize: '13px', lineHeight: 1.8, paddingLeft: '1rem', margin: 0 }}>
              {selectedExercise === 'Squat' && (
                <>
                  <li>Keep chest up and back straight</li>
                  <li>Push knees out over toes</li>
                  <li>Drive through heels to stand</li>
                </>
              )}
              {selectedExercise === 'Bicep Curl' && (
                <>
                  <li>Keep elbows tucked at sides</li>
                  <li>Avoid swinging your torso</li>
                  <li>Squeeze at the top of each rep</li>
                </>
              )}
              {selectedExercise === 'Push-Up' && (
                <>
                  <li>Keep core tight throughout</li>
                  <li>Lower chest to near the floor</li>
                  <li>Elbows at ~45° from body</li>
                </>
              )}
              {selectedExercise === 'Shoulder Press' && (
                <>
                  <li>Press directly overhead</li>
                  <li>Avoid arching lower back</li>
                  <li>Control the descent slowly</li>
                </>
              )}
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AiCamera;
