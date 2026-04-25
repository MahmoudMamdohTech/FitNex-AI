import React, { useState, useEffect, useRef } from 'react';
import Webcam from 'react-webcam';

// Rely on global window objects injected via CDN in index.html
const Pose = window.Pose;
const POSE_CONNECTIONS = window.POSE_CONNECTIONS;
const Camera = window.Camera;
const drawConnectors = window.drawConnectors;
const drawLandmarks = window.drawLandmarks;

const calculateAngle = (a, b, c) => {
  const radians = Math.atan2(c.y - b.y, c.x - b.x) - Math.atan2(a.y - b.y, a.x - b.x);
  let angle = Math.abs(radians * 180.0 / Math.PI);
  if (angle > 180.0) angle = 360 - angle;
  return angle;
};

const AiCamera = () => {
  const [selectedExercise, setSelectedExercise] = useState('Squat');
  const [isRunning, setIsRunning] = useState(false);
  const [reps, setReps] = useState(0);
  const [stage, setStage] = useState('down');
  const [feedback, setFeedback] = useState('Stand in frame');

  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const cameraRef = useRef(null);
  
  // Need to hold refs for live state inside the mediapipe callback
  const activeExerciseRef = useRef(selectedExercise);
  const stageRef = useRef(stage);
  const repsRef = useRef(reps);

  // Sync state to refs
  useEffect(() => { activeExerciseRef.current = selectedExercise; }, [selectedExercise]);
  useEffect(() => { stageRef.current = stage; }, [stage]);
  useEffect(() => { repsRef.current = reps; }, [reps]);

  const onResults = (results) => {
    if (!canvasRef.current || !webcamRef.current?.video) return;

    const videoWidth = webcamRef.current.video.videoWidth;
    const videoHeight = webcamRef.current.video.videoHeight;
    canvasRef.current.width = videoWidth;
    canvasRef.current.height = videoHeight;

    const canvasCtx = canvasRef.current.getContext('2d');
    canvasCtx.save();
    canvasCtx.clearRect(0, 0, videoWidth, videoHeight);

    // Draw the camera output
    canvasCtx.drawImage(results.image, 0, 0, videoWidth, videoHeight);

    // Track Joints & Draw Skeleton
    if (results.poseLandmarks) {
      drawConnectors(canvasCtx, results.poseLandmarks, POSE_CONNECTIONS, { color: '#39ff14', lineWidth: 4 });
      drawLandmarks(canvasCtx, results.poseLandmarks, { color: '#ffffff', lineWidth: 2, radius: 4 });

      const landmarks = results.poseLandmarks;
      const ex = activeExerciseRef.current.toLowerCase();

      try {
        if (ex === "squat") {
          const hip = landmarks[23];  // LEFT_HIP
          const knee = landmarks[25]; // LEFT_KNEE
          const ankle = landmarks[27]; // LEFT_ANKLE

          if (hip.visibility > 0.5 && knee.visibility > 0.5) {
            const angle = calculateAngle(hip, knee, ankle);
            if (angle > 160) {
              if (stageRef.current === 'down') setFeedback('Go lower!');
              setStage('up');
            }
            if (angle < 100 && stageRef.current === 'up') {
              setStage('down');
              setFeedback('Good rep!');
              setReps(r => r + 1);
            }
          } else {
            setFeedback('Align full body in frame');
          }
        } 
        else if (ex === "bicep curl") {
          const useLeft = landmarks[13].visibility > landmarks[14].visibility;
          const shoulder = useLeft ? landmarks[11] : landmarks[12];
          const elbow    = useLeft ? landmarks[13] : landmarks[14];
          const wrist    = useLeft ? landmarks[15] : landmarks[16];

          if (shoulder.visibility > 0.5 && elbow.visibility > 0.5) {
            const angle = calculateAngle(shoulder, elbow, wrist);
            if (angle > 160) {
              setStage('down');
            }
            if (angle < 45 && stageRef.current === 'down') {
              setStage('up');
              setFeedback('Good squeeze!');
              setReps(r => r + 1);
            }
          } else {
            setFeedback('Show your arm clearly');
          }
        }
        else if (ex === "push-up") {
          const useLeft = landmarks[13].visibility > landmarks[14].visibility;
          const shoulder = useLeft ? landmarks[11] : landmarks[12];
          const elbow    = useLeft ? landmarks[13] : landmarks[14];
          const wrist    = useLeft ? landmarks[15] : landmarks[16];

          if (shoulder.visibility > 0.5 && elbow.visibility > 0.5) {
            const angle = calculateAngle(shoulder, elbow, wrist);
            if (angle > 160) {
              if (stageRef.current === 'down') setFeedback('Good rep!');
              if (stageRef.current === 'down') setReps(r => r + 1);
              setStage('up');
            }
            if (angle < 90 && stageRef.current === 'up') {
              setStage('down');
              setFeedback('Push up!');
            }
          } else {
            setFeedback('Ensure full upper body is visible');
          }
        }
        else if (ex === "shoulder press") {
          const useLeft = landmarks[13].visibility > landmarks[14].visibility;
          const shoulder = useLeft ? landmarks[11] : landmarks[12];
          const elbow    = useLeft ? landmarks[13] : landmarks[14];
          const wrist    = useLeft ? landmarks[15] : landmarks[16];

          if (shoulder.visibility > 0.5 && elbow.visibility > 0.5) {
            const angle = calculateAngle(shoulder, elbow, wrist);
            // Down position = arms bent near shoulders (< 90 deg)
            if (angle < 90) {
              setStage('down');
            }
            // Up position = arms extended (> 150 deg)
            if (angle > 150 && stageRef.current === 'down') {
              setStage('up');
              setFeedback('Good lift!');
              setReps(r => r + 1);
            }
          } else {
            setFeedback('Show your upper body');
          }
        }
      } catch (err) {
        console.error(err);
      }
    } else {
      setFeedback('No human detected');
    }

    canvasCtx.restore();
  };

  const startCamera = () => {
    setIsRunning(true);
    setReps(0);
    setFeedback('Requesting Camera Access...');
  };

  const handleVideoReady = () => {
    setFeedback('Initializing AI Engine...');
    
    if (!webcamRef.current?.video) return;

    const pose = new Pose({
      locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/pose/${file}`,
    });

    pose.setOptions({
      modelComplexity: 1,
      smoothLandmarks: true,
      enableSegmentation: false,
      smoothSegmentation: false,
      minDetectionConfidence: 0.6,
      minTrackingConfidence: 0.6
    });

    pose.onResults(onResults);

        cameraRef.current = new Camera(webcamRef.current.video, {
            onFrame: async () => {
                if (webcamRef.current?.video) {
                    await pose.send({ image: webcamRef.current.video });
                }
            },
            width: 1280,
            height: 720
        });
    
    cameraRef.current.start();
    setFeedback('AI Connected. Move into frame.');
  };

  const stopCamera = () => {
    setIsRunning(false);
    if (cameraRef.current) {
        cameraRef.current.stop();
    }
    // PHP Save hook would go here for DB tracking!
  };

  return (
    <div style={{ animation: 'fadeIn 0.6s ease-out', maxWidth: '1000px', margin: '0 auto' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 'bold' }}>AI <span className="neon">Vision</span></h1>
        <p style={{ color: 'var(--text-muted)' }}>Running locally in your browser for zero latency.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) 300px', gap: '24px', alignItems: 'stretch' }}>
        
        {/* Main Camera Viewport */}
        <div className="preferences-card" style={{ width: '100%', padding: '0', position: 'relative', overflow: 'hidden', minHeight: '650px', background: '#000', border: '2px solid var(--neon-green)', borderRadius: '16px' }}>
          {isRunning ? (
            <>
              {/* Invisible Webcam to feed MediaPipe */}
              <Webcam
                ref={webcamRef}
                style={{ display: 'none' }}
                onUserMedia={handleVideoReady}
                videoConstraints={{ width: 1280, height: 720 }}
              />
              {/* Output Canvas where Skeleton is Drawn */}
              <canvas
                ref={canvasRef}
                style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scaleX(-1)' }}
              />

              {/* AR UI Overlay */}
              <div style={{ position: 'absolute', top: 20, left: 20, background: 'rgba(0,0,0,0.6)', padding: '10px 20px', borderRadius: '12px', border: '1px solid #39ff14' }}>
                <div style={{ color: '#aaa', fontSize: '12px', fontWeight: 'bold' }}>EXERCISE</div>
                <div style={{ color: '#fff', fontSize: '24px', fontWeight: '900' }}>{selectedExercise.toUpperCase()}</div>
              </div>

              <div style={{ position: 'absolute', top: 20, right: 20, background: 'rgba(0,0,0,0.6)', padding: '10px 30px', borderRadius: '12px', border: '1px solid #39ff14', textAlign: 'center' }}>
                <div style={{ color: '#aaa', fontSize: '12px', fontWeight: 'bold' }}>REPS</div>
                <div style={{ color: '#39ff14', fontSize: '42px', fontWeight: '900', lineHeight: 1 }}>{reps}</div>
              </div>

              <div style={{ position: 'absolute', bottom: 30, left: '50%', transform: 'translateX(-50%)', background: 'rgba(57, 255, 20, 0.2)', padding: '8px 25px', borderRadius: '20px', backdropFilter: 'blur(5px)', border: '1px solid #39ff14', color: '#fff', fontWeight: '600' }}>
                {feedback}
              </div>
            </>
          ) : (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span className="material-symbols-outlined" style={{ fontSize: '64px', color: '#333', marginBottom: '16px' }}>videocam_off</span>
              <h3 style={{ color: '#888' }}>CAMERA INACTIVE</h3>
            </div>
          )}
        </div>

        {/* Controls Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="preferences-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '15px' }}>Configuration</h3>
            <label className="form-label">Active Exercise</label>
            <select 
              className="form-input" 
              value={selectedExercise} 
              onChange={(e) => setSelectedExercise(e.target.value)}
              disabled={isRunning}
            >
              <option value="Squat">Squat</option>
              <option value="Bicep Curl">Bicep Curl</option>
              <option value="Push-Up">Push-Up</option>
              <option value="Shoulder Press">Shoulder Press</option>
            </select>
          </div>

          <div className="preferences-card">
             <h3 style={{ fontSize: '1.1rem', marginBottom: '15px' }}>Session Control</h3>
             {!isRunning ? (
                <button onClick={startCamera} className="btn-primary" style={{ width: '100%', padding: '14px', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <span className="material-symbols-outlined">play_circle</span> Start Camera
                </button>
             ) : (
                <button onClick={stopCamera} style={{ width: '100%', padding: '14px', fontSize: '16px', background: 'rgba(255,0,0,0.1)', color: '#ff4444', border: '1px solid #ff4444', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                    <span className="material-symbols-outlined">stop_circle</span> Stop & Save
                </button>
             )}
          </div>

          {isRunning && (
            <div className="preferences-card" style={{ background: 'rgba(0,0,0,0.3)', border: '1px solid #222' }}>
                <div style={{ color: '#aaa', fontSize: '12px', marginBottom: '5px' }}>Live State</div>
                <div style={{ color: '#fff', fontSize: '18px', fontWeight: 'bold' }}>{stage.toUpperCase()}</div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default AiCamera;
