import { siteConfig } from '../../config/siteConfig';
import FloatingWindow from '../effects/FloatingWindow';

export default function MapEmbed() {
  return (
    <FloatingWindow intensity="medium">
      <div className="w-full h-[400px] rounded-lg overflow-hidden border floating-window-shadow">
        <iframe
          src={siteConfig.mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Clinic Location"
        />
      </div>
    </FloatingWindow>
  );
}
