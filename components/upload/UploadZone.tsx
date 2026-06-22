'use client';

import { useRef, useState, useCallback } from 'react';
import { UploadedImage } from '@/types';

interface UploadZoneProps {
  images: UploadedImage[];
  onAdd: (files: File[]) => void;
  onRemove: (id: string) => void;
}

export default function UploadZone({ images, onAdd, onRemove }: UploadZoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const valid = Array.from(files)
      .filter((f) => f.type.startsWith('image/'))
      .slice(0, 10 - images.length);
    if (valid.length) onAdd(valid);
  };

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    handleFiles(e.dataTransfer.files);
  }, [images]);

  return (
    <div
      className={`drop-zone ${dragging ? 'dragging' : ''}`}
      onClick={() => images.length === 0 && inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={onDrop}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => handleFiles(e.target.files)}
      />

      {/* Animated scan line */}
      <div className="drop-zone-bg" />
      <div className="drop-zone-scan" />

      {/* Corner brackets */}
      <div className="drop-corner tl" />
      <div className="drop-corner tr" />
      <div className="drop-corner bl" />
      <div className="drop-corner br" />

      {images.length === 0 ? (
        <div className="drop-inner">
          {/* 3D Orbit Icon */}
          <div className="drop-icon-3d">
            <div className="orbit-ring orbit-ring-1" />
            <div className="orbit-ring orbit-ring-2" />
            <div className="orbit-ring orbit-ring-3" />
            <div className="orbit-core" />
            <div className="orbit-dot orbit-dot-1" />
            <div className="orbit-dot orbit-dot-2" />
            <div className="orbit-dot orbit-dot-3" />
          </div>
          <div className="drop-title">Drop your photos here</div>
          <div className="drop-hint">or click to browse · up to 10 images · all formats</div>
        </div>
      ) : (
        <div className="thumbnails-grid">
          {images.map((img, idx) => (
            <div
              key={img.id}
              className="thumb-wrap"
              style={{ animationDelay: `${idx * 40}ms` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={img.url} alt="" className="thumb-img" />
              <button
                className="thumb-remove"
                onClick={(e) => { e.stopPropagation(); onRemove(img.id); }}
              >×</button>
            </div>
          ))}
          {images.length < 10 && (
            <button
              className="thumb-add"
              onClick={(e) => { e.stopPropagation(); inputRef.current?.click(); }}
            >+</button>
          )}
        </div>
      )}
    </div>
  );
}
