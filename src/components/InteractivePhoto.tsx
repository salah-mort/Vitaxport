import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface InteractivePhotoProps {
    src: string;
    alt: string;
    caption?: string;
    eyebrow?: string;
    className?: string;
    /** Rounds the frame; pass a Tailwind radius class to override. */
    rounded?: string;
    onClick?: () => void;
    priority?: boolean;
}

/**
 * A photo tile with a hover lift + gradient caption reveal. Used anywhere the
 * site shows real product photography (Hero strip, StoryPage gallery, the
 * spice journey page) so the "interactive image" treatment stays consistent
 * instead of being reinvented per section.
 */
export const InteractivePhoto = ({
    src,
    alt,
    caption,
    eyebrow,
    className,
    rounded = 'rounded-[1.75rem]',
    onClick,
    priority = false,
}: InteractivePhotoProps) => {
    const Wrapper = onClick ? motion.button : motion.div;

    return (
        <Wrapper
            onClick={onClick}
            whileHover={{ y: -8 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className={cn(
                'group relative block w-full overflow-hidden border border-border/60 bg-muted shadow-sm transition-shadow duration-500 hover:shadow-[0_30px_60px_-20px_rgb(0_0_0/0.35)]',
                rounded,
                onClick && 'cursor-pointer text-start',
                className
            )}
        >
            <img
                src={src}
                alt={alt}
                loading={priority ? 'eager' : 'lazy'}
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            {(caption || eyebrow) && (
                <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {eyebrow && (
                        <div className="mb-1 text-[10px] font-black uppercase tracking-widest text-white/70">
                            {eyebrow}
                        </div>
                    )}
                    {caption && <div className="text-base font-black leading-tight text-white">{caption}</div>}
                </div>
            )}
        </Wrapper>
    );
};
