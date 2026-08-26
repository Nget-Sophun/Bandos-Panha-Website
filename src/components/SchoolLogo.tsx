import type { ImgHTMLAttributes } from 'react';

type SchoolLogoProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'>;

export function SchoolLogo({
  alt = 'Bandos Panha Crest',
  className,
  ...props
}: SchoolLogoProps) {
  return (
    <img
      src="/logo-bandospanha.svg"
      alt={alt}
      width={497}
      height={502}
      className={className}
      {...props}
    />
  );
}