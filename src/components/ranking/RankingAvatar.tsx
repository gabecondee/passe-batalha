import { useState } from 'react';
import { User } from 'lucide-react';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

export function RankingAvatar({ src, name }: { src?: string | null; name: string }) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  return (
    <Avatar>
      {src && src !== failedSrc ? (
        <img
          key={src}
          src={src}
          alt={name}
          loading="lazy"
          decoding="async"
          className="size-full object-cover"
          onError={() => setFailedSrc(src)}
        />
      ) : (
        <AvatarFallback role="img" aria-label={`Foto indisponível de ${name}`}>
          <User aria-hidden="true" className="size-5 text-muted-foreground" />
        </AvatarFallback>
      )}
    </Avatar>
  );
}
