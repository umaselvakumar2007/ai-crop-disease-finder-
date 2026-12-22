import { useEffect, useState } from 'react';
import { MessageSquare, Send, Users } from 'lucide-react';
import { DISTRICTS } from '../data/districts';
import { getUiBaseLang } from '../data/hubTranslations';
import { CommunityPost, Language } from '../types/app';

interface CommunitySectionProps {
  lang: Language;
}

export function CommunitySection({ lang }: CommunitySectionProps) {
  const isTa = getUiBaseLang(lang) === 'ta';
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [authorName, setAuthorName] = useState('');
  const [district, setDistrict] = useState(DISTRICTS[0].nameEn);
  const [crop, setCrop] = useState('Tomato');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/community')
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { items?: CommunityPost[] } | null) => {
        if (d?.items) setPosts(d.items);
      })
      .catch(() => {});
  }, []);

  const submitPost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;
    setFeedback(null);
    try {
      const res = await fetch('/api/community', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName: authorName.trim() || (isTa ? 'விவசாயி' : 'Farmer'),
          district,
          crop,
          title,
          message,
        }),
      });
      if (!res.ok) throw new Error();
      const created = (await res.json()) as CommunityPost;
      setPosts((prev) => [created, ...prev]);
      setTitle('');
      setMessage('');
      setFeedback(isTa ? 'உங்கள் கேள்வி சமூகத்தில் பதிவிடப்பட்டது.' : 'Posted to the farmer community.');
    } catch {
      setFeedback(isTa ? 'பதிவிட முடியவில்லை.' : 'Could not submit post.');
    }
  };

  const submitReply = async (postId: string) => {
    const text = (replyDrafts[postId] || '').trim();
    if (!text) return;
    try {
      const res = await fetch(`/api/community/${encodeURIComponent(postId)}/replies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          authorName: authorName.trim() || (isTa ? 'விவசாயி' : 'Farmer'),
          message: text,
        }),
      });
      if (!res.ok) return;
      const updated = (await res.json()) as CommunityPost;
      setPosts((prev) => prev.map((p) => (p.id === postId ? updated : p)));
      setReplyDrafts((prev) => ({ ...prev, [postId]: '' }));
    } catch {
      // Ignore
    }
  };

  return (
    <div className="space-y-6 pt-6 border-t border-[#DCE6DF]">
      <div className="flex items-start gap-3">
        <Users className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" />
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#14231A]">
            {isTa ? 'விவசாயிகள் சமூகம் (கேள்வி & பதில்)' : 'Farmer Community Network'}
          </h2>
          <p className="text-sm text-[#4A5D51] mt-1">
            {isTa
              ? 'உங்கள் பகுதி விவசாயிகளிடம் அனுபவங்களைப் பகிர்ந்து கொள்ளுங்கள். (பயனர் பதிவுகள் அதிகாரப்பூர்வ அரசு ஆலோசனைகள் அல்ல.)'
              : 'Share field experiences and ask questions with fellow farmers. Community posts are peer discussions, not official government prescriptions.'}
          </p>
        </div>
      </div>

      <form onSubmit={submitPost} className="bg-white rounded-2xl border border-[#DCE6DF] p-5 sm:p-6 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder={isTa ? 'உங்கள் பெயர் (விருப்பமானது)' : 'Your name (optional)'}
            className="min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] text-sm"
          />
          <select
            value={district}
            onChange={(e) => setDistrict(e.target.value)}
            className="min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm"
          >
            {DISTRICTS.map((d) => (
              <option key={d.id} value={d.nameEn}>
                {isTa ? d.nameTa : d.nameEn}
              </option>
            ))}
          </select>
          <select
            value={crop}
            onChange={(e) => setCrop(e.target.value)}
            className="min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] bg-white text-sm"
          >
            <option value="Tomato">{isTa ? 'தக்காளி' : 'Tomato'}</option>
            <option value="Potato">{isTa ? 'உருளைக்கிழங்கு' : 'Potato'}</option>
            <option value="Pepper">{isTa ? 'குடைமிளகாய்' : 'Pepper'}</option>
          </select>
        </div>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={isTa ? 'கேள்வி தலைப்பு' : 'Question or topic title'}
          className="w-full min-h-[44px] px-3 rounded-xl border border-[#CBD8CF] text-sm"
          required
        />
        <textarea
          rows={2}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={isTa ? 'விவரங்களை எழுதுங்கள்...' : 'Share your question or tip...'}
          className="w-full p-3 rounded-xl border border-[#CBD8CF] text-sm"
          required
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-[#15803D]">{feedback}</span>
          <button
            type="submit"
            className="min-h-[44px] px-5 rounded-xl bg-[#15803D] text-white font-semibold text-sm inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>{isTa ? 'பதிவிடு' : 'Post Question'}</span>
          </button>
        </div>
      </form>

      {posts.length === 0 ? (
        <p className="text-sm text-[#4A5D51]">
          {isTa ? 'இன்னும் பதிவுகள் இல்லை. முதல் கேள்வியைப் பதிவிடுங்கள்.' : 'No community discussions yet. Start the first conversation above.'}
        </p>
      ) : (
        <div className="space-y-4">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-2xl border border-[#DCE6DF] p-5 space-y-3">
              <div>
                <p className="text-xs text-[#5A6D61] tabular-nums mb-1">
                  {post.authorName} · {post.district} · {post.crop} ·{' '}
                  {new Date(post.createdAt).toLocaleDateString(isTa ? 'ta-IN' : 'en-IN')}
                </p>
                <h3 className="text-base font-bold text-[#14231A]">{post.title}</h3>
                <p className="text-sm text-[#3B4E42] mt-1">{post.message}</p>
              </div>

              {post.replies.length > 0 && (
                <div className="bg-[#F7F9F7] rounded-xl p-3.5 space-y-2">
                  {post.replies.map((rep) => (
                    <div key={rep.id} className="text-sm">
                      <span className="font-semibold text-[#14532D]">{rep.authorName}: </span>
                      <span className="text-[#3B4E42]">{rep.message}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-2 pt-1">
                <input
                  type="text"
                  value={replyDrafts[post.id] || ''}
                  onChange={(e) => setReplyDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))}
                  placeholder={isTa ? 'பதில் எழுதுங்கள்...' : 'Write a reply...'}
                  className="flex-1 min-h-[40px] px-3 rounded-xl border border-[#CBD8CF] text-sm"
                />
                <button
                  type="button"
                  onClick={() => submitReply(post.id)}
                  className="min-h-[40px] px-4 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-[#14532D] text-xs sm:text-sm font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{isTa ? 'பதில்' : 'Reply'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
