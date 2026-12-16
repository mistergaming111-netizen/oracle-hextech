import { cosmeticById, type Profile } from '../lib/profile';
import { ChampionImage } from './ChampionImage';

/** Avatar d'invocateur : portrait choisi + bordure cosmétique. */
export function Avatar({ profile, size = 40, className = '' }: { profile: Profile; size?: number; className?: string }) {
  const frame = cosmeticById(profile.border)?.css ?? 'hx-frame-gold';
  return (
    <span className={`hx-frame ${frame} relative inline-block shrink-0 ${className}`} style={{ width: size, height: size }} data-testid="avatar">
      <span className="absolute inset-[2px] overflow-hidden bg-void">
        {profile.avatar ? (
          <ChampionImage id={profile.avatar} alt="" className="h-full w-full" />
        ) : (
          <span className="flex h-full w-full items-center justify-center bg-gradient-to-b from-magic-deep/60 to-void font-display font-black text-gold-2" style={{ fontSize: size * 0.42 }}>
            {profile.name.trim().charAt(0).toUpperCase() || '?'}
          </span>
        )}
      </span>
    </span>
  );
}
