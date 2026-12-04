import React, { useState } from 'react';
import { Upload, Trash2, Video, Image as ImageIcon, Info } from 'lucide-react';

export default function MediaUploader({
  mode = 'photo', // 'photo' | 'video' | 'both'
  images = [],
  onChangeImages,
  video = null, // { url, name, caption, sizeLabel }
  onChangeVideo,
}) {
  const [mediaError, setMediaError] = useState('');

  const handlePhotoFiles = (e) => {
    setMediaError('');
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      if (!file.type.startsWith('image/')) {
        setMediaError('Unsupported image format. Please upload JPG, PNG, WebP, or SVG.');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setMediaError('Image exceeds 5 MB frontend preview limit.');
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string' && onChangeImages) {
          onChangeImages((prev) => [
            ...prev,
            { id: `${Date.now()}-${Math.random()}`, url: reader.result, caption: '' },
          ]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleVideoFile = (e) => {
    setMediaError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      setMediaError('Unsupported video format. Supported: MP4, WebM, MOV (max 50 MB preview).');
      return;
    }
    if (file.size > 50 * 1024 * 1024) {
      setMediaError('Video exceeds 50 MB local preview limit.');
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    if (onChangeVideo) {
      onChangeVideo({
        url: objectUrl,
        name: file.name,
        caption: video?.caption || '',
        sizeLabel: `${(file.size / (1024 * 1024)).toFixed(1)} MB (Local Preview)`,
      });
    }
  };

  return (
    <div style={{ display: 'grid', gap: 12 }}>
      {mediaError && (
        <div style={{ padding: 10, borderRadius: 8, background: 'rgba(220,38,38,0.14)', color: '#ef4444', fontSize: 12.5 }}>
          {mediaError}
        </div>
      )}

      {(mode === 'photo' || mode === 'both') && (
        <div style={{ padding: 14, borderRadius: 12, border: '1px dashed var(--ct-border-strong)', background: 'var(--ct-bg-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: images.length ? 12 : 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <ImageIcon size={16} color="var(--ct-accent)" />
              <span><strong>Photo Upload</strong> (JPG, PNG, WebP · max 5 MB each)</span>
            </div>
            <label className="a-btn a-btn--cyan" style={{ cursor: 'pointer' }}>
              <Upload size={14} />
              <span>{images.length ? 'Add More Photos' : 'Select Photo(s)'}</span>
              <input type="file" accept="image/*" multiple onChange={handlePhotoFiles} style={{ display: 'none' }} />
            </label>
          </div>

          {images.length > 0 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 10 }}>
              {images.map((img, idx) => (
                <div key={img.id || idx} style={{ border: '1px solid var(--ct-border)', borderRadius: 10, padding: 8, background: 'var(--ct-surface)' }}>
                  <img src={img.url} alt={img.caption || `Uploaded ${idx + 1}`} style={{ width: '100%', height: 120, objectFit: 'cover', borderRadius: 6 }} />
                  <input
                    type="text"
                    className="a-input"
                    style={{ width: '100%', padding: '5px 8px', fontSize: 12, marginTop: 6 }}
                    placeholder="Add photo caption..."
                    value={img.caption || ''}
                    onChange={(e) => {
                      const val = e.target.value;
                      onChangeImages((prev) => prev.map((it, i) => (i === idx ? { ...it, caption: val } : it)));
                    }}
                  />
                  <button
                    type="button"
                    className="a-btn a-btn--danger"
                    style={{ width: '100%', justifyContent: 'center', padding: '4px 8px', fontSize: 11.5, marginTop: 6 }}
                    onClick={() => onChangeImages((prev) => prev.filter((_, i) => i !== idx))}
                  >
                    <Trash2 size={12} /> Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {(mode === 'video' || mode === 'both') && (
        <div style={{ padding: 14, borderRadius: 12, border: '1px dashed var(--ct-border-strong)', background: 'var(--ct-bg-elevated)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <Video size={16} color="var(--ct-accent)" />
              <span><strong>Video Upload</strong> (MP4, WebM, MOV · max 50 MB)</span>
            </div>
            <label className="a-btn a-btn--cyan" style={{ cursor: 'pointer' }}>
              <Upload size={14} />
              <span>{video?.url ? 'Replace Video' : 'Select Video File'}</span>
              <input type="file" accept="video/mp4,video/webm,video/quicktime,video/*" onChange={handleVideoFile} style={{ display: 'none' }} />
            </label>
          </div>

          <div style={{ marginTop: 8, fontSize: 11.5, color: 'var(--ct-text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Info size={13} />
            <span>Frontend preview mode: selected video plays locally; permanent cloud video storage activates when connected to the Node.js media API.</span>
          </div>

          {video?.url && (
            <div style={{ marginTop: 12 }}>
              <video src={video.url} controls style={{ width: '100%', maxHeight: 240, borderRadius: 8, background: '#000' }} />
              <div style={{ display: 'flex', gap: 8, marginTop: 8, alignItems: 'center' }}>
                <input
                  type="text"
                  className="a-input"
                  style={{ flex: 1, padding: '6px 10px', fontSize: 12.5 }}
                  placeholder="Add video caption..."
                  value={video.caption || ''}
                  onChange={(e) => onChangeVideo({ ...video, caption: e.target.value })}
                />
                <button type="button" className="a-btn a-btn--danger" onClick={() => onChangeVideo(null)}>
                  <Trash2 size={13} /> Remove Video
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
