import { useEffect, useRef, useState } from 'react';
import Tesseract from 'tesseract.js';
import { parseOCRResult } from '../utils/parser';
import './CameraView.css';

export function CameraView() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedData, setExtractedData] = useState(null);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [error, setError] = useState(null);
  const [permissionDenied, setPermissionDenied] = useState(false);

  // Initialize camera stream
  useEffect(() => {
    const videoElement = videoRef.current;

    const startCamera = async () => {
      try {
        setPermissionDenied(false);
        setError(null);
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: 'environment', // Use rear camera on mobile
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
        });

        if (videoElement) {
          videoElement.srcObject = stream;
          setIsStreaming(true);
        }
      } catch (err) {
        if (err.name === 'NotAllowedError') {
          setPermissionDenied(true);
          setError('Camera permission denied. Please enable camera access in your browser settings.');
        } else if (err.name === 'NotFoundError') {
          setError('No camera found on this device.');
        } else {
          setError(`Failed to access camera: ${err.message}`);
        }
        console.error('Camera access error:', err);
      }
    };

    startCamera();

    return () => {
      if (videoElement && videoElement.srcObject) {
        const tracks = videoElement.srcObject.getTracks();
        tracks.forEach((track) => track.stop());
        setIsStreaming(false);
      }
    };
  }, []);

  // Capture frame from video stream
  const captureFrame = () => {
    if (videoRef.current && canvasRef.current) {
      const context = canvasRef.current.getContext('2d');
      canvasRef.current.width = videoRef.current.videoWidth;
      canvasRef.current.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      return canvasRef.current.toDataURL('image/png');
    }
    return null;
  };

  // Process image with Tesseract OCR
  const processImage = async (imageData) => {
    setIsProcessing(true);
    setOcrProgress(0);
    setError(null);

    try {
      const result = await Tesseract.recognize(imageData, 'eng', {
        logger: (m) => {
          if (m.status === 'recognizing') {
            setOcrProgress(Math.round(m.progress * 100));
          }
        },
      });

      const extractedText = result.data.text;
      const parsedData = parseOCRResult(extractedText);

      setExtractedData({
        rawText: extractedText,
        parsed: parsedData,
      });
    } catch (err) {
      setError(`OCR Error: ${err.message}`);
      console.error('OCR Error:', err);
    } finally {
      setIsProcessing(false);
      setOcrProgress(0);
    }
  };

  // Handle capture button click
  const handleCapture = () => {
    const imageData = captureFrame();
    if (imageData) {
      processImage(imageData);
    }
  };

  // Handle permission request retry
  const handleRetryPermission = () => {
    window.location.reload();
  };

  if (permissionDenied) {
    return (
      <div className="camera-container error-state">
        <div className="permission-denied">
          <h2>📹 Camera Permission Required</h2>
          <p>{error}</p>
          <button onClick={handleRetryPermission} className="btn btn-primary">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="camera-container">
      {error && (
        <div className="error-banner">
          <span>⚠️ {error}</span>
          <button onClick={() => setError(null)} className="close-btn">✕</button>
        </div>
      )}

      <div className="camera-section">
        <video
          ref={videoRef}
          className="video-stream"
          autoPlay
          playsInline
          muted
        />
        <canvas ref={canvasRef} style={{ display: 'none' }} />

        <div className="camera-overlay">
          <div className="focus-frame" />
        </div>
      </div>

      <div className="controls-section">
        <button
          onClick={handleCapture}
          disabled={!isStreaming || isProcessing}
          className="btn btn-primary btn-large"
        >
          {isProcessing ? '🔄 Processing...' : '📸 Capture Card'}
        </button>

        {isProcessing && (
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${ocrProgress}%` }}
            />
            <span className="progress-text">{ocrProgress}%</span>
          </div>
        )}
      </div>

      {extractedData && (
        <div className="results-section">
          <h2>✅ Extracted Information</h2>

          <div className="extracted-fields">
            {extractedData.parsed.name && (
              <div className="field">
                <label>Name:</label>
                <p>{extractedData.parsed.name}</p>
              </div>
            )}

            {extractedData.parsed.jobTitle && (
              <div className="field">
                <label>Job Title:</label>
                <p>{extractedData.parsed.jobTitle}</p>
              </div>
            )}

            {extractedData.parsed.company && (
              <div className="field">
                <label>Company:</label>
                <p>{extractedData.parsed.company}</p>
              </div>
            )}

            {extractedData.parsed.email && (
              <div className="field">
                <label>Email:</label>
                <p>
                  <a href={`mailto:${extractedData.parsed.email}`}>
                    {extractedData.parsed.email}
                  </a>
                </p>
              </div>
            )}

            {extractedData.parsed.phone && (
              <div className="field">
                <label>Phone:</label>
                <p>
                  <a href={`tel:${extractedData.parsed.phone}`}>
                    {extractedData.parsed.phone}
                  </a>
                </p>
              </div>
            )}

            {extractedData.parsed.website && (
              <div className="field">
                <label>Website:</label>
                <p>
                  <a
                    href={
                      extractedData.parsed.website.startsWith('http')
                        ? extractedData.parsed.website
                        : `https://${extractedData.parsed.website}`
                    }
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {extractedData.parsed.website}
                  </a>
                </p>
              </div>
            )}
          </div>

          <details className="raw-text-section">
            <summary>📄 Show Raw OCR Text</summary>
            <div className="raw-text">
              <p>{extractedData.rawText}</p>
            </div>
          </details>

          <div className="action-buttons">
            <button
              onClick={() => {
                setExtractedData(null);
                setOcrProgress(0);
              }}
              className="btn btn-secondary"
            >
              Clear Results
            </button>
            <button
              onClick={() => {
                if (extractedData.parsed) {
                  const text = Object.entries(extractedData.parsed)
                    .filter(([, v]) => v)
                    .map(([k, v]) => `${k}: ${v}`)
                    .join('\n');
                  navigator.clipboard.writeText(text);
                  alert('Data copied to clipboard!');
                }
              }}
              className="btn btn-secondary"
            >
              Copy to Clipboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
