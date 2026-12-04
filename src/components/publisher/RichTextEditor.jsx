import React, { useRef } from 'react';
import {
  Heading2,
  Heading3,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Link2,
  Quote,
  ImagePlus,
  RemoveFormatting,
} from 'lucide-react';

export function renderArticleMarkup(text) {
  if (!text || !text.trim()) {
    return '<p style="color:var(--ct-text-muted)">Your formatted article content preview will appear here...</p>';
  }

  const blocks = text
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks
    .map((block) => {
      let html = block
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/__(.+?)__/g, '<u>$1</u>')
        .replace(/_(.+?)_/g, '<em>$1</em>')
        .replace(
          /!\[([^\]]*)\]\(([^)]+)\)/g,
          '<figure style="margin:12px 0"><img src="$2" alt="$1" style="max-width:100%;border-radius:8px" /><figcaption style="font-size:12px;color:var(--ct-text-muted);margin-top:4px">$1</figcaption></figure>'
        )
        .replace(
          /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
          '<a href="$2" target="_blank" rel="noreferrer" style="color:var(--ct-accent);text-decoration:underline">$1</a>'
        );

      if (html.startsWith('### ')) {
        return `<h4 style="margin:14px 0 6px;font-family:var(--font-serif);font-size:19px">${html.slice(4)}</h4>`;
      }
      if (html.startsWith('## ')) {
        return `<h3 style="margin:16px 0 8px;font-family:var(--font-serif);font-size:22px">${html.slice(3)}</h3>`;
      }
      if (html.startsWith('&gt; ')) {
        return `<blockquote style="margin:12px 0;padding:10px 14px;border-left:3px solid var(--ct-accent);background:var(--ct-surface-soft);font-style:italic">${html.slice(5)}</blockquote>`;
      }
      if (html.split('\n').every((line) => line.trim().startsWith('- '))) {
        const items = html
          .split('\n')
          .map((l) => `<li>${l.trim().slice(2)}</li>`)
          .join('');
        return `<ul style="padding-left:22px;margin:10px 0">${items}</ul>`;
      }
      if (html.split('\n').every((line) => /^\d+\.\s/.test(line.trim()))) {
        const items = html
          .split('\n')
          .map((l) => `<li>${l.trim().replace(/^\d+\.\s/, '')}</li>`)
          .join('');
        return `<ol style="padding-left:22px;margin:10px 0">${items}</ol>`;
      }
      return `<p style="margin:0 0 14px;line-height:1.72">${html.replace(/\n/g, '<br/>')}</p>`;
    })
    .join('');
}

export default function RichTextEditor({ value, onChange, rows = 10 }) {
  const ref = useRef(null);

  const wrapSelection = (before, after = '', fallback = 'text') => {
    const el = ref.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = value.slice(start, end) || fallback;
    const next = value.slice(0, start) + before + selected + after + value.slice(end);
    onChange(next);
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + before.length, start + before.length + selected.length);
    }, 0);
  };

  const handleInsertLink = () => {
    const url = window.prompt('Enter hyperlink URL (https://...):', 'https://wmo.int');
    if (!url) return;
    wrapSelection('[', `](${url})`, 'Source Link');
  };

  const handleInsertInlineImage = () => {
    const url = window.prompt('Enter inline image URL or path (e.g., /images/hazard-flood.jpg):', '/images/hazard-flood.jpg');
    if (!url) return;
    const caption = window.prompt('Enter image caption:', 'Satellite observation') || 'Environmental image';
    wrapSelection(`\n\n![${caption}](${url})\n\n`, '', '');
  };

  const handleClearFormatting = () => {
    const el = ref.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    if (start === end) return;
    const cleaned = value
      .slice(start, end)
      .replace(/^#{2,3}\s+/gm, '')
      .replace(/^>\s+/gm, '')
      .replace(/^-\s+/gm, '')
      .replace(/^\d+\.\s+/gm, '')
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/__(.+?)__/g, '$1')
      .replace(/_(.+?)_/g, '$1');
    onChange(value.slice(0, start) + cleaned + value.slice(end));
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 5,
          padding: 7,
          borderRadius: '10px 10px 0 0',
          background: 'var(--ct-bg-elevated)',
          border: '1px solid var(--ct-border)',
          borderBottom: 'none',
        }}
      >
        <button type="button" className="a-btn" style={{ padding: '5px 8px' }} onClick={() => wrapSelection('## ', '', 'Section Heading')} title="Heading">
          <Heading2 size={14} />
        </button>
        <button type="button" className="a-btn" style={{ padding: '5px 8px' }} onClick={() => wrapSelection('### ', '', 'Subheading')} title="Subheading">
          <Heading3 size={14} />
        </button>
        <button type="button" className="a-btn" style={{ padding: '5px 8px' }} onClick={() => wrapSelection('**', '**', 'bold text')} title="Bold">
          <Bold size={14} />
        </button>
        <button type="button" className="a-btn" style={{ padding: '5px 8px' }} onClick={() => wrapSelection('_', '_', 'italic text')} title="Italic">
          <Italic size={14} />
        </button>
        <button type="button" className="a-btn" style={{ padding: '5px 8px' }} onClick={() => wrapSelection('__', '__', 'underlined text')} title="Underline">
          <Underline size={14} />
        </button>
        <button type="button" className="a-btn" style={{ padding: '5px 8px' }} onClick={() => wrapSelection('\n- ', '', 'List item')} title="Bullet List">
          <List size={14} />
        </button>
        <button type="button" className="a-btn" style={{ padding: '5px 8px' }} onClick={() => wrapSelection('\n1. ', '', 'Numbered item')} title="Numbered List">
          <ListOrdered size={14} />
        </button>
        <button type="button" className="a-btn" style={{ padding: '5px 8px' }} onClick={() => wrapSelection('> ', '', 'Quoted observation')} title="Quote">
          <Quote size={14} />
        </button>
        <button type="button" className="a-btn" style={{ padding: '5px 8px' }} onClick={handleInsertLink} title="Hyperlink">
          <Link2 size={14} />
        </button>
        <button type="button" className="a-btn" style={{ padding: '5px 8px' }} onClick={handleInsertInlineImage} title="Insert Image">
          <ImagePlus size={14} />
        </button>
        <button type="button" className="a-btn" style={{ padding: '5px 8px' }} onClick={handleClearFormatting} title="Clear Formatting on Selection">
          <RemoveFormatting size={14} />
        </button>
      </div>

      <textarea
        ref={ref}
        className="a-input"
        rows={rows}
        style={{ width: '100%', borderRadius: '0 0 10px 10px', lineHeight: 1.65, padding: '14px 16px' }}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write your environmental article... Separate paragraphs with a blank line. Highlight text and use the toolbar for headings, bold, italic, underline, lists, quotes, links, or inline images."
      />
    </div>
  );
}
