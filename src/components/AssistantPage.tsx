import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ImagePlus,
  Loader2,
  Mic,
  Square,
  Send,
  Trash2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../data/districts';
import { getHubCopy } from '../data/hubTranslations';
import { useVoiceRecorder } from '../hooks/useVoiceRecorder';
import { ChatMessage, Language } from '../types/app';

interface AssistantPageProps {
  lang: Language;
}

const CHAT_KEY = 'paiyir_mozhi_chat_v1';

export function AssistantPage({ lang }: AssistantPageProps) {
  const hub = getHubCopy(lang);
  const speechCode = LANGUAGE_OPTIONS.find((l) => l.code === lang)?.speechCode || 'ta-IN';

  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem(CHAT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore
    }
    return [];
  });
  const [inputText, setInputText] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [ttsLoadingId, setTtsLoadingId] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  const stopAudio = useCallback(() => {
    if (audioElRef.current) {
      audioElRef.current.pause();
      audioElRef.current.src = '';
      audioElRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
    setTtsLoadingId(null);
  }, []);

  const handleTranscript = useCallback((transcript: string) => {
    setNotice(null);
    setInputText((prev) => (prev ? `${prev} ${transcript}` : transcript));
  }, []);

  const handleVoiceError = useCallback((msg: string) => {
    setNotice(msg);
  }, []);

  const { isRecording, isTranscribing, toggleRecording } = useVoiceRecorder({
    lang,
    onTranscript: handleTranscript,
    onError: handleVoiceError,
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHAT_KEY, JSON.stringify(messages.slice(-24)));
    } catch {
      // Ignore quota errors
    }
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    return () => stopAudio();
  }, [stopAudio]);

  const handleAttachPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!['image/jpeg', 'image/jpg', 'image/png'].includes(file.type)) {
      setNotice('JPG / PNG only.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setNotice('Max 5 MB image.');
      return;
    }
    setNotice(null);
    setImageFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImagePreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const toggleSpeak = async (msg: ChatMessage) => {
    if (speakingId === msg.id || ttsLoadingId === msg.id) {
      stopAudio();
      return;
    }
    stopAudio();
    setNotice(null);
    setTtsLoadingId(msg.id);

    try {
      const res = await fetch('/api/voice/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: msg.text.slice(0, 1200), lang }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data?.audioBase64) {
        const mime = data.mimeType || 'audio/wav';
        const audio = new Audio(`data:${mime};base64,${data.audioBase64}`);
        audioElRef.current = audio;
        audio.onended = () => {
          setSpeakingId(null);
          audioElRef.current = null;
        };
        audio.onerror = () => {
          setSpeakingId(null);
          audioElRef.current = null;
          setNotice(lang === 'ta' ? 'ஒலி இயக்க முடியவில்லை.' : 'Audio playback failed.');
        };
        setTtsLoadingId(null);
        setSpeakingId(msg.id);
        await audio.play();
        return;
      }
    } catch {
      // Fall back to browser speechSynthesis below
    }

    // Fallback to browser SpeechSynthesis if server TTS is unavailable
    setTtsLoadingId(null);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(msg.text);
      utter.lang = speechCode;
      utter.rate = 0.95;
      utter.onend = () => setSpeakingId(null);
      utter.onerror = () => setSpeakingId(null);
      setSpeakingId(msg.id);
      window.speechSynthesis.speak(utter);
    } else {
      setNotice(lang === 'ta' ? 'ஒலி வாசிப்பு இந்தச் சாதனத்தில் கிடைக்கவில்லை.' : 'Speech playback is unavailable on this device.');
    }
  };

  const sendMessage = async (overrideText?: string) => {
    const text = (overrideText ?? inputText).trim();
    if ((!text && !imageFile) || isSending) return;
    setNotice(null);

    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      role: 'user',
      text: text || (lang === 'ta' ? 'இந்தப் படத்தைப் பரிசோதிக்கவும்' : 'Please inspect this crop photo.'),
      imageDataUrl: imagePreview || undefined,
      createdAt: new Date().toISOString(),
    };

    const formData = new FormData();
    formData.append('message', userMsg.text);
    formData.append('lang', lang);
    if (imageFile) formData.append('image', imageFile);

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setImageFile(null);
    setImagePreview(null);
    setIsSending(true);

    try {
      const res = await fetch('/api/chat', { method: 'POST', body: formData });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.reply) {
        setNotice(data?.error || 'Could not reach AI assistant.');
        return;
      }
      const replyMsg: ChatMessage = {
        id: `a_${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        createdAt: data.createdAt || new Date().toISOString(),
      };
      setMessages((prev) => [...prev, replyMsg]);
    } catch {
      setNotice('Network error. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#14231A] mb-1">
            {hub.assistant.title}
          </h1>
          <p className="text-sm sm:text-base text-[#4A5D51]">{hub.assistant.subtitle}</p>
        </div>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => {
              stopAudio();
              setMessages([]);
              localStorage.removeItem(CHAT_KEY);
            }}
            className="min-h-[40px] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#5A6D61] hover:text-[#991B1B] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>{hub.assistant.clearChat}</span>
          </button>
        )}
      </div>

      {/* Chat Thread */}
      <div className="bg-white rounded-2xl border border-[#DCE6DF] p-4 sm:p-6 min-h-[340px] max-h-[520px] overflow-y-auto space-y-4">
        <div className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] p-4 text-sm sm:text-base text-[#14532D] leading-relaxed">
          {hub.assistant.welcome}
        </div>

        {messages.length === 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {hub.assistant.quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#F7F9F7] border border-[#DCE6DF] text-xs sm:text-sm text-[#14231A] hover:border-[#15803D] hover:bg-[#F0FDF4] text-left cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[88%] sm:max-w-[78%] rounded-2xl p-4 space-y-2 ${
                msg.role === 'user'
                  ? 'bg-[#15803D] text-white'
                  : 'bg-[#F4F8F5] text-[#14231A] border border-[#E2ECE5]'
              }`}
            >
              {msg.imageDataUrl && (
                <img
                  src={msg.imageDataUrl}
                  alt="Attached crop"
                  className="rounded-xl max-h-48 object-cover mb-2"
                />
              )}
              <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              {msg.role === 'assistant' && (
                <button
                  type="button"
                  onClick={() => toggleSpeak(msg)}
                  className="min-h-[36px] px-3 py-1 rounded-lg bg-white border border-[#DCE6DF] text-xs font-semibold text-[#14532D] inline-flex items-center gap-1.5 hover:bg-[#F0FDF4] cursor-pointer"
                >
                  {ttsLoadingId === msg.id ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{lang === 'ta' ? 'தயாராகிறது...' : 'Loading...'}</span>
                    </>
                  ) : speakingId === msg.id ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>{hub.assistant.stopSpeak}</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{hub.assistant.speak}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        ))}

        {isSending && (
          <div className="flex justify-start">
            <div className="rounded-2xl bg-[#F4F8F5] border border-[#E2ECE5] px-4 py-3 inline-flex items-center gap-2 text-sm text-[#4A5D51]">
              <Loader2 className="w-4 h-4 animate-spin text-[#15803D]" />
              <span>...</span>
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Composer */}
      <div className="bg-white rounded-2xl border border-[#DCE6DF] p-3 sm:p-4 space-y-3">
        {imagePreview && (
          <div className="relative inline-block">
            <img src={imagePreview} alt="Preview" className="h-20 w-20 object-cover rounded-xl border border-[#DCE6DF]" />
            <button
              type="button"
              onClick={() => {
                setImageFile(null);
                setImagePreview(null);
              }}
              aria-label={hub.assistant.removePhoto}
              className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#14231A] text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {(isRecording || isTranscribing) && (
          <div className="rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] px-3.5 py-2.5 flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#14532D]">
            {isTranscribing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{lang === 'ta' ? 'உங்கள் குரல் உரையாக மாற்றப்படுகிறது...' : 'Transcribing your voice...'}</span>
              </>
            ) : (
              <>
                <Mic className="w-4 h-4 text-[#DC2626]" />
                <span>
                  {lang === 'ta'
                    ? 'பதிவு நடக்கிறது... பேசி முடித்ததும் நிறுத்து பொத்தானை அழுத்தவும்.'
                    : 'Recording... tap the stop button when you finish speaking.'}
                </span>
              </>
            )}
          </div>
        )}

        {notice && <p className="text-xs sm:text-sm text-[#991B1B]">{notice}</p>}

        <div className="flex items-end gap-2">
          <input ref={fileInputRef} type="file" accept="image/jpeg,image/png" onChange={handleAttachPhoto} className="hidden" />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="min-h-[48px] min-w-[48px] rounded-xl border border-[#DCE6DF] bg-[#F7F9F7] text-[#14532D] hover:bg-[#DCFCE7] flex items-center justify-center shrink-0 cursor-pointer"
            aria-label={hub.assistant.attachPhoto}
          >
            <ImagePlus className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setNotice(null);
              toggleRecording();
            }}
            disabled={isTranscribing}
            className={`min-h-[48px] min-w-[48px] rounded-xl border flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-60 ${
              isRecording
                ? 'bg-[#DC2626] border-[#DC2626] text-white'
                : 'border-[#DCE6DF] bg-[#F7F9F7] text-[#14532D] hover:bg-[#DCFCE7]'
            }`}
            aria-label={isRecording ? hub.assistant.stopListen : hub.assistant.listen}
          >
            {isTranscribing ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : isRecording ? (
              <Square className="w-4 h-4 fill-current" />
            ) : (
              <Mic className="w-5 h-5" />
            )}
          </button>

          <textarea
            rows={1}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage();
              }
            }}
            placeholder={hub.assistant.placeholder}
            className="flex-1 min-h-[48px] max-h-32 px-3.5 py-3 rounded-xl border border-[#CBD8CF] text-sm sm:text-base text-[#14231A] placeholder:text-[#6B7E72] resize-none focus:border-[#15803D]"
          />

          <button
            type="button"
            onClick={() => sendMessage()}
            disabled={isSending || isRecording || isTranscribing || (!inputText.trim() && !imageFile)}
            className="min-h-[48px] px-4 sm:px-5 rounded-xl bg-[#15803D] text-white font-semibold text-sm hover:bg-[#166534] disabled:opacity-50 inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">{hub.assistant.send}</span>
          </button>
        </div>
      </div>

      <p className="text-xs text-[#5A6D61]">{hub.assistant.safetyNote}</p>
    </div>
  );
}
