import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface QrCodeSvgProps {
  url: string;
  className?: string;
  ariaLabel?: string;
  onSvgReady?: (svgString: string) => void;
}

export function QrCodeSvg({ url, className = 'w-full h-full', ariaLabel, onSvgReady }: QrCodeSvgProps) {
  const [svgMarkup, setSvgMarkup] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toString(url, {
      type: 'svg',
      margin: 0,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#232C38',
        light: '#FFFFFF',
      },
    })
      .then((svg) => {
        if (!active) return;
        const normalized = svg.replace('<svg ', '<svg class="w-full h-full block" ');
        setSvgMarkup(normalized);
        if (onSvgReady) onSvgReady(normalized);
      })
      .catch(() => {
        if (!active) return;
        setSvgMarkup('');
      });

    return () => {
      active = false;
    };
  }, [url, onSvgReady]);

  if (!svgMarkup) {
    return (
      <div
        className={`${className} flex items-center justify-center bg-[#EBEDF0] rounded text-[#232C38] text-xs font-mono`}
        aria-label={ariaLabel}
      >
        QR
      </div>
    );
  }

  return (
    <div
      className={className}
      aria-label={ariaLabel}
      role="img"
      dangerouslySetInnerHTML={{ __html: svgMarkup }}
    />
  );
}
