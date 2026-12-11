import { Play, Heart, MessageCircle, Send } from 'lucide-react';

// Illustrated placeholder thumbnails. If a project has `image`, the real image is used instead.
export default function PortfolioThumb({ item }) {
  const [c1, c2] = item.tint;
  const bg = { background: `linear-gradient(135deg, ${c1}, ${c2})` };

  if (item.image) {
    return <img src={item.image} alt={`${item.title} preview`} className="pthumb__img" loading="lazy" />;
  }

  if (item.variant === 'video') {
    return (
      <div className="pthumb pthumb--video" style={bg} role="img" aria-label={`${item.title} video thumbnail`}>
        <div className="pthumb__frame">
          <div className="pthumb__subject">
            <span className="pthumb__head" />
            <span className="pthumb__body" />
          </div>
          <span className="pthumb__play"><Play size={22} fill="currentColor" /></span>
          <span className="pthumb__caption">AI captions on</span>
        </div>
        <div className="pthumb__timeline">
          <i style={{ width: '22%' }} /><i style={{ width: '14%' }} /><i style={{ width: '30%' }} /><i style={{ width: '18%' }} />
        </div>
      </div>
    );
  }

  if (item.variant === 'ad') {
    return (
      <div className="pthumb pthumb--ad" style={bg} role="img" aria-label={`${item.title} ad creative preview`}>
        <div className="pthumb__post">
          <div className="pthumb__post-head">
            <span className="pthumb__avatar" />
            <span className="pthumb__lines"><i /><i /></span>
            <span className="pthumb__sponsored">Sponsored</span>
          </div>
          <div className="pthumb__creative" style={bg}>
            <strong>Limited Offer</strong>
            <span>Book today</span>
          </div>
          <div className="pthumb__post-foot">
            <Heart size={14} /><MessageCircle size={14} /><Send size={14} />
            <span className="pthumb__cta">Learn more</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pthumb pthumb--website" style={bg} role="img" aria-label={`${item.title} website preview`}>
      <div className="pthumb__browser">
        <div className="pthumb__browser-bar"><i /><i /><i /></div>
        <div className="pthumb__page">
          <div className="pthumb__nav"><span /><span /><span /><span /></div>
          <div className="pthumb__hero">
            <div className="pthumb__hero-text"><i /><i /><b style={bg} /></div>
            <div className="pthumb__hero-img" style={bg} />
          </div>
          <div className="pthumb__cards"><span /><span /><span /></div>
        </div>
      </div>
    </div>
  );
}
