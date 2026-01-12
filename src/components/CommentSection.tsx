import { useState, useEffect } from 'react';
import StarIcon from './StarIcon';

interface Comment {
  id: string;
  author: string;
  content: string;
  rating: number;
  date: string;
}

interface CommentSectionProps {
  lang?: string;
}

// Translations for React component
const translations: Record<string, Record<string, string>> = {
  en: {
    title: 'COMMENTS',
    name: 'Your name...',
    placeholder: 'Write a comment...',
    rating: 'Rating:',
    submit: 'SUBMIT',
  },
  de: {
    title: 'KOMMENTARE',
    name: 'Dein Name...',
    placeholder: 'Schreibe einen Kommentar...',
    rating: 'Bewertung:',
    submit: 'SENDEN',
  },
  fr: {
    title: 'COMMENTAIRES',
    name: 'Votre nom...',
    placeholder: 'Écrire un commentaire...',
    rating: 'Note:',
    submit: 'ENVOYER',
  },
  es: {
    title: 'COMENTARIOS',
    name: 'Tu nombre...',
    placeholder: 'Escribe un comentario...',
    rating: 'Puntuación:',
    submit: 'ENVIAR',
  },
};

// Fake comments data
const FAKE_COMMENTS: Comment[] = [
  {
    id: '1',
    author: 'PokeMaster99',
    content: 'This game is amazing! I love catching all the Pokemon and using them in battles.',
    rating: 5,
    date: '2025-12-24',
  },
  {
    id: '2',
    author: 'TDFan2025',
    content: 'Great tower defense mechanics combined with Pokemon. Very addictive!',
    rating: 5,
    date: '2025-12-23',
  },
  {
    id: '3',
    author: 'GamerGirl',
    content: 'Spent hours playing this. The evolution system is really cool.',
    rating: 4,
    date: '2025-12-22',
  },
  {
    id: '4',
    author: 'RetroPlayer',
    content: 'Brings back memories of the original Pokemon games. Love the pixel art style!',
    rating: 5,
    date: '2025-12-21',
  },
];

const STORAGE_KEY = 'user_comments';

export default function CommentSection({ lang = 'en' }: CommentSectionProps) {
  const t = translations[lang] || translations.en;

  const [comments, setComments] = useState<Comment[]>(FAKE_COMMENTS);
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [authorName, setAuthorName] = useState('');

  // Load user comments from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const userComments = JSON.parse(saved) as Comment[];
      setComments([...userComments, ...FAKE_COMMENTS]);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newComment.trim() || !authorName.trim()) return;

    const userComment: Comment = {
      id: `user_${Date.now()}`,
      author: authorName,
      content: newComment,
      rating: newRating,
      date: new Date().toISOString().split('T')[0],
    };

    // Save to localStorage (only visible to this user)
    const saved = localStorage.getItem(STORAGE_KEY);
    const userComments = saved ? JSON.parse(saved) : [];
    userComments.unshift(userComment);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userComments));

    // Update UI
    setComments([userComment, ...comments]);
    setNewComment('');
    setAuthorName('');
    setNewRating(5);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <StarIcon
        key={i}
        className={`w-3 h-3 ${i < rating ? 'text-pokemon-yellow' : 'text-pokemon-gray'}`}
      />
    ));
  };

  return (
    <div className="bg-pokemon-gray rounded-lg p-4">
      <h2 className="text-sm text-pokemon-yellow mb-4 pl-3 relative before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:bg-pokemon-yellow">
        {t.title}
      </h2>

      {/* Comment Form */}
      <form onSubmit={handleSubmit} className="mb-6 bg-pokemon-dark rounded-lg overflow-hidden">
        {/* Rating Row */}
        <div className="flex items-center gap-2 px-3 py-2 border-b border-pokemon-gray/30">
          <span className="text-[10px] text-pokemon-light/70">{t.rating}</span>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setNewRating(star)}
                className="min-w-[28px] min-h-[28px] flex items-center justify-center"
              >
                <StarIcon className={`w-5 h-5 ${star <= newRating ? 'text-pokemon-yellow' : 'text-pokemon-gray'}`} />
              </button>
            ))}
          </div>
        </div>
        {/* Name Input */}
        <div className="mx-3 my-2">
          <input
            type="text"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder={t.name}
            className="w-full bg-black/30 text-pokemon-light text-xs px-3 py-3 rounded outline-none border border-pokemon-gray/30 focus:border-pokemon-yellow placeholder:text-pokemon-light/40"
          />
        </div>
        {/* Comment Textarea */}
        <div className="mx-3 mb-2">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder={t.placeholder}
            rows={3}
            className="w-full bg-black/30 text-pokemon-light text-xs px-3 py-3 rounded outline-none resize-none border border-pokemon-gray/30 focus:border-pokemon-yellow placeholder:text-pokemon-light/40"
          />
        </div>
        {/* Submit Button */}
        <div className="px-3 py-2 border-t border-pokemon-gray/30 flex justify-end">
          <button
            type="submit"
            className="bg-pokemon-blue hover:bg-blue-600 text-pokemon-light px-4 py-2 rounded text-[10px] transition-colors"
          >
            {t.submit}
          </button>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-3 md:space-y-4 max-h-96 overflow-y-auto pr-4">
        {comments.map((comment) => (
          <div key={comment.id} className="bg-pokemon-dark p-3 rounded space-y-1.5">
            <div className="text-xs text-pokemon-yellow">{comment.author}</div>
            <div className="flex items-center gap-2">
              <div className="flex items-center">{renderStars(comment.rating)}</div>
              <span className="text-[10px] text-pokemon-light/50">
                {new Date(comment.date).toLocaleDateString(lang, { year: 'numeric', month: 'short', day: 'numeric' })}
              </span>
            </div>
            <p className="text-xs md:text-sm text-pokemon-light leading-relaxed font-sans">{comment.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
