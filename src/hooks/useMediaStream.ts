import { useState, useEffect, useRef } from 'react';

export interface MediaStreamState {
  stream: MediaStream | null;
  isVideoEnabled: boolean;
  isAudioEnabled: boolean;
  error: string | null;
  isLoading: boolean;
}

export const useMediaStream = () => {
  const [state, setState] = useState<MediaStreamState>({
    stream: null,
    isVideoEnabled: false,
    isAudioEnabled: false,
    error: null,
    isLoading: false
  });

  const streamRef = useRef<MediaStream | null>(null);

  const startStream = async (video: boolean = true, audio: boolean = true) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));

    try {
      const constraints: MediaStreamConstraints = {
        video: video ? {
          width: { ideal: 1280, min: 640 },
          height: { ideal: 720, min: 480 },
          frameRate: { ideal: 30, min: 15 },
          facingMode: 'user'
        } : false,
        audio: audio ? {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
          sampleRate: 44100
        } : false
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;

      setState({
        stream,
        isVideoEnabled: video,
        isAudioEnabled: audio,
        error: null,
        isLoading: false
      });

      return stream;
    } catch (error) {
      let errorMessage = 'Failed to access media devices';
      
      if (error instanceof Error) {
        if (error.name === 'NotAllowedError') {
          errorMessage = 'Camera/microphone access denied. Please allow permissions and try again.';
        } else if (error.name === 'NotFoundError') {
          errorMessage = 'No camera or microphone found. Please connect a device and try again.';
        } else if (error.name === 'NotReadableError') {
          errorMessage = 'Camera/microphone is already in use by another application.';
        } else if (error.name === 'OverconstrainedError') {
          errorMessage = 'Camera constraints not supported. Trying with lower quality...';
          // Try with fallback constraints
          try {
            const fallbackConstraints: MediaStreamConstraints = {
              video: video ? { width: 640, height: 480 } : false,
              audio: audio
            };
            const stream = await navigator.mediaDevices.getUserMedia(fallbackConstraints);
            streamRef.current = stream;
            setState({
              stream,
              isVideoEnabled: video,
              isAudioEnabled: audio,
              error: null,
              isLoading: false
            });
            return stream;
          } catch (fallbackError) {
            errorMessage = 'Camera not supported with any quality settings.';
          }
        } else {
          errorMessage = error.message;
        }
      }
      
      setState(prev => ({
        ...prev,
        error: errorMessage,
        isLoading: false
      }));
      throw new Error(errorMessage);
    }
  };

  const stopStream = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => {
        track.stop();
      });
      streamRef.current = null;
    }

    setState({
      stream: null,
      isVideoEnabled: false,
      isAudioEnabled: false,
      error: null,
      isLoading: false
    });
  };

  const toggleVideo = async () => {
    if (!streamRef.current) return;

    const videoTrack = streamRef.current.getVideoTracks()[0];
    if (videoTrack) {
      videoTrack.enabled = !videoTrack.enabled;
      setState(prev => ({ ...prev, isVideoEnabled: videoTrack.enabled }));
    }
  };

  const toggleAudio = async () => {
    if (!streamRef.current) return;

    const audioTrack = streamRef.current.getAudioTracks()[0];
    if (audioTrack) {
      audioTrack.enabled = !audioTrack.enabled;
      setState(prev => ({ ...prev, isAudioEnabled: audioTrack.enabled }));
    }
  };

  useEffect(() => {
    return () => {
      stopStream();
    };
  }, []);

  // Initialize camera preview (without audio to avoid feedback)
  const initializePreview = async () => {
    try {
      await startStream(true, false);
    } catch (error) {
      console.warn('Failed to initialize camera preview:', error);
    }
  };

  return {
    ...state,
    startStream,
    stopStream,
    toggleVideo,
    toggleAudio,
    initializePreview
  };
};