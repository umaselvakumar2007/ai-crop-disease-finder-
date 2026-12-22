import { useCallback, useEffect, useRef, useState } from 'react';
import { Language } from '../types/app';

interface UseVoiceRecorderOptions {
  lang: Language;
  onTranscript: (text: string) => void;
  onError: (msg: string) => void;
}

function getSupportedMimeType(): string {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates = [
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/mp4',
    'audio/ogg;codecs=opus',
  ];
  for (const type of candidates) {
    if (MediaRecorder.isTypeSupported(type)) return type;
  }
  return '';
}

function extensionForMime(mime: string): string {
  if (mime.includes('mp4')) return 'mp4';
  if (mime.includes('ogg')) return 'ogg';
  if (mime.includes('wav')) return 'wav';
  return 'webm';
}

export function useVoiceRecorder({ lang, onTranscript, onError }: UseVoiceRecorderOptions) {
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);

  const recorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const releaseStream = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      try {
        if (recorderRef.current && recorderRef.current.state !== 'inactive') {
          recorderRef.current.stop();
        }
      } catch {
        // Ignore teardown errors
      }
      releaseStream();
    };
  }, [releaseStream]);

  const stopAndTranscribe = useCallback(() => {
    const rec = recorderRef.current;
    if (rec && rec.state !== 'inactive') {
      rec.stop();
    }
    setIsRecording(false);
  }, []);

  const startRecording = useCallback(async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      onError(
        lang === 'ta'
          ? 'இந்தச் சாதனத்தில் மைக்ரோஃபோன் பதிவு ஆதரிக்கப்படவில்லை. தயவுசெய்து தட்டச்சு செய்யவும்.'
          : 'Microphone recording is not supported on this device/browser. Please type your question.'
      );
      return;
    }
    if (typeof MediaRecorder === 'undefined') {
      onError(
        lang === 'ta'
          ? 'இந்த உலாவியில் ஆடியோ பதிவு ஆதரிக்கப்படவில்லை.'
          : 'Audio recording is not supported in this browser.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];

      const mimeType = getSupportedMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          chunksRef.current.push(ev.data);
        }
      };

      recorder.onstop = async () => {
        releaseStream();
        setIsRecording(false);

        const actualMime = recorder.mimeType || mimeType || 'audio/webm';
        const blob = new Blob(chunksRef.current, { type: actualMime });
        chunksRef.current = [];

        if (blob.size < 400) {
          onError(
            lang === 'ta'
              ? 'குரல் பதிவு மிகவும் சிறியதாக உள்ளது. மீண்டும் தெளிவாகப் பேசுங்கள்.'
              : 'Recording was too short. Please tap the mic and speak clearly.'
          );
          return;
        }

        setIsTranscribing(true);
        try {
          const ext = extensionForMime(actualMime);
          const form = new FormData();
          form.append('audio', blob, `voice_${Date.now()}.${ext}`);
          form.append('lang', lang);

          const res = await fetch('/api/voice/transcribe', {
            method: 'POST',
            body: form,
          });
          const data = await res.json().catch(() => null);
          if (!res.ok || !data?.transcript) {
            onError(
              data?.error ||
                (lang === 'ta'
                  ? 'குரலை உரையாக மாற்ற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.'
                  : 'Could not transcribe voice recording. Please try again.')
            );
            return;
          }
          onTranscript(String(data.transcript).trim());
        } catch {
          onError(
            lang === 'ta'
              ? 'சேவையகத்துடன் இணைக்க முடியவில்லை. மீண்டும் முயற்சிக்கவும்.'
              : 'Network error while transcribing voice. Please try again.'
          );
        } finally {
          setIsTranscribing(false);
        }
      };

      recorder.onerror = () => {
        releaseStream();
        setIsRecording(false);
        onError(
          lang === 'ta'
            ? 'மைக்ரோஃபோன் பதிவில் பிழை ஏற்பட்டது.'
            : 'Microphone recording error occurred.'
        );
      };

      recorderRef.current = recorder;
      recorder.start(250);
      setIsRecording(true);
    } catch (err) {
      releaseStream();
      setIsRecording(false);
      const name = (err as DOMException)?.name || '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError') {
        onError(
          lang === 'ta'
            ? 'மைக்ரோஃபோன் அனுமதி மறுக்கப்பட்டுள்ளது. உலாவி அமைப்புகளில் மைக்ரோஃபோனை அனுமதித்து மீண்டும் முயற்சிக்கவும்.'
            : 'Microphone permission denied. Please allow microphone access in your browser settings and try again.'
        );
      } else {
        onError(
          lang === 'ta'
            ? 'மைக்ரோஃபோனைத் தொடங்க முடியவில்லை. சாதனத்தைச் சரிபார்க்கவும்.'
            : 'Could not access microphone on this device.'
        );
      }
    }
  }, [lang, onError, onTranscript, releaseStream]);

  const toggleRecording = useCallback(() => {
    if (isTranscribing) return;
    if (isRecording) {
      stopAndTranscribe();
    } else {
      startRecording();
    }
  }, [isRecording, isTranscribing, startRecording, stopAndTranscribe]);

  return {
    isRecording,
    isTranscribing,
    toggleRecording,
    stopRecording: stopAndTranscribe,
  };
}
