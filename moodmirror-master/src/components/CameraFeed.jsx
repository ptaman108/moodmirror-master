import React, { useRef, useEffect, useState } from "react";
import * as faceapi from "face-api.js";

const CameraFeed = ({ onEmotionDetected }) => {
  const videoRef = useRef();
  const canvasRef = useRef();
  const [isModelReady, setIsModelReady] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  let helpTimeout = useRef(null);

  useEffect(() => {
    const loadModels = async () => {
      await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
      await faceapi.nets.faceExpressionNet.loadFromUri("/models");
      setIsModelReady(true);
      startVideo();
    };
    loadModels();

    return () => {
      clearTimeout(helpTimeout.current);
    };
  }, []);

  const startVideo = () => {
    navigator.mediaDevices.getUserMedia({ video: true }).then((stream) => {
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    });
  };

  const handleVideoPlay = () => {
    const detectFace = async () => {
      if (!videoRef.current || !canvasRef.current) return;

      const video = videoRef.current;
      const canvas = canvasRef.current;
      const displaySize = {
        width: video.clientWidth,
        height: video.clientHeight,
      };
      faceapi.matchDimensions(canvas, displaySize);

      const detections = await faceapi
        .detectAllFaces(video, new faceapi.TinyFaceDetectorOptions())
        .withFaceExpressions();

      const resizedDetections = faceapi.resizeResults(detections, displaySize);
      canvas.getContext("2d").clearRect(0, 0, canvas.width, canvas.height);

      if (resizedDetections.length > 0) {
        const emotions = resizedDetections.map((d) => {
          const getDominantEmotion = (emotions) => {
            let dominantEmotion = "neutral";
            let maxConfidence = 0;

            for (const emotion in emotions) {
              if (emotions[emotion] > maxConfidence) {
                maxConfidence = emotions[emotion];
                dominantEmotion = emotion;
              }
            }
            if (dominantEmotion === "neutral") {
              for (const emotion in emotions) {
                if (emotion !== "neutral" && emotions[emotion] > 0.1) {
                  dominantEmotion = emotion;
                  break;
                }
              }
            }
            return dominantEmotion;
          };
          return getDominantEmotion(d.expressions);
        });

        onEmotionDetected(emotions);

        resizedDetections.forEach((detection, i) => {
          const box = detection.detection.box;
          const drawBox = new faceapi.draw.DrawBox(box, {
            label: emotions[i],
            boxColor: "blue",
            lineWidth: 4,
          });
          drawBox.draw(canvas);
        });

        setShowHelp(false);
        clearTimeout(helpTimeout.current);
      } else {
        onEmotionDetected([]);
        if (!helpTimeout.current) {
          helpTimeout.current = setTimeout(() => {
            setShowHelp(true);
          }, 5000);
        }
      }
    };

    const interval = setInterval(detectFace, 500);
    return () => clearInterval(interval);
  };

  return (
    <div className="flex flex-col items-center w-full">
      {!isModelReady ? (
        <p>Loading models...</p>
      ) : (
        <div className="relative w-full max-w-2xl">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            onPlay={handleVideoPlay}
            className="rounded-2xl shadow-lg w-full h-auto"
          />
          <canvas ref={canvasRef} className="absolute top-0 left-0" />
          {showHelp && (
            <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-black bg-opacity-50 rounded-2xl">
              <p className="text-white text-center text-lg p-4">
                Make sure your face is well-lit and centered in the frame.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CameraFeed;
