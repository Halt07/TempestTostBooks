import { asset } from '../site';

/** A whole picture, or a stand-in showing the title until there is one. */
export const Cover = ({ image, alt, title }: { image?: string; alt: string; title: string }) => (image
  ? <img className="cover" src={asset(image)} alt={alt} loading="lazy" />
  : <div className="cover no-cover" aria-hidden="true"><b>{title}</b>Cover coming soon</div>);
