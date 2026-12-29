"use client";

import { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

/**
 * Thành phần hiển thị hình ảnh có cơ chế dự phòng khi ảnh lỗi tải (theo Edge Case PRD).
 */
export default function SafeImage({
  src,
  alt,
  width,
  height,
  className = "",
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center rounded border border-[#e2ddd3] bg-[#eef3fa] p-4 text-center text-xs text-[#4f5663] ${className}`}
      >
        <span>Hình ảnh minh họa tạm thời không khả dụng</span>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
