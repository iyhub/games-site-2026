import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  TelegramShareButton,
  RedditShareButton,
  FacebookIcon,
  XIcon,
  WhatsappIcon,
  TelegramIcon,
  RedditIcon,
} from 'react-share';
import StarIcon from './StarIcon';

interface ShareButtonsProps {
  url: string;
  title: string;
  rating: number;
  className?: string;
}

export default function ShareButtons({ url, title, rating, className }: ShareButtonsProps) {
  const shareText = `Check out ${title} - Play now for free!`;

  // Wrapper component for touch-friendly buttons
  const TouchWrapper = ({ children }: { children: React.ReactNode }) => (
    <span className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] hover:bg-pokemon-dark/30 rounded-full transition-colors" >
      {children}
    </span>
  );

  return (
    <div className={` flex items-center justify-between gap-2 p-3 bg-pokemon-gray rounded-lg my-4 ${className}`}>
      {/* Left: Title and Rating */}
      <div className="flex items-center gap-2 min-w-0">
        <h1 className="text-sm md:text-base text-pokemon-light truncate">{title}</h1>
        <div className="flex items-center gap-1 shrink-0">
          <StarIcon className="w-4 h-4 text-pokemon-yellow" />
          <span className="text-xs text-pokemon-light">{rating?.toFixed(1) ?? '0.0'}</span>
        </div>
      </div>
      {/* Right: Share Buttons */}
      <div className="flex gap-1 shrink-0">
        <FacebookShareButton url={url} title={shareText}>
          <TouchWrapper>
            <FacebookIcon size={32} round bgStyle={{ fill: '#3B4CCA' }} />
          </TouchWrapper>
        </FacebookShareButton>

        <TwitterShareButton url={url} title={shareText}>
          <TouchWrapper>
            <XIcon size={32} round bgStyle={{ fill: '#1a1a2e' }} />
          </TouchWrapper>
        </TwitterShareButton>

        <WhatsappShareButton url={url} title={shareText}>
          <TouchWrapper>
            <WhatsappIcon size={32} round />
          </TouchWrapper>
        </WhatsappShareButton>

        <TelegramShareButton url={url} title={shareText}>
          <TouchWrapper>
            <TelegramIcon size={32} round />
          </TouchWrapper>
        </TelegramShareButton>

        <RedditShareButton url={url} title={shareText}>
          <TouchWrapper>
            <RedditIcon size={32} round />
          </TouchWrapper>
        </RedditShareButton>
      </div>
    </div>
  );
}
