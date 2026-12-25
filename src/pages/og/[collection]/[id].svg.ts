import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import type { ToolCollection } from '../../../lib/content';
import { collectionLabel, isToolCollection } from '../../../lib/content';
import { splitTitle } from '../../../lib/title';

export async function getStaticPaths() {
  const collections: ToolCollection[] = ['sh', 'tools', 'mac', 'alternatives'];
  const paths = [];

  for (const collection of collections) {
    const entries = await getCollection(collection);
    for (const entry of entries) {
      paths.push({
        params: { collection, id: entry.id },
        props: { entry },
      });
    }
  }

  return paths;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function wrapText(text: string, maxChars: number, maxLines: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxChars) {
      if (current) lines.push(current);
      current = word;
      if (lines.length >= maxLines) break;
    } else {
      current = next;
    }
  }
  if (current && lines.length < maxLines) lines.push(current);
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    lines[maxLines - 1] = `${lines[maxLines - 1].replace(/\s+\S*$/, '')}…`;
  }
  return lines;
}

export const GET: APIRoute = async ({ props, params }) => {
  const collection = params.collection || '';
  if (!isToolCollection(collection)) {
    return new Response('Not found', { status: 404 });
  }

  const entry = props.entry;
  if (!entry) {
    return new Response('Not found', { status: 404 });
  }

  const { name, tagline } = splitTitle(entry.data.title);
  const nameLines = wrapText(name, 24, 2);
  const taglineLines = tagline ? wrapText(tagline, 50, 2) : [];
  const category = entry.data.category;
  const label = collectionLabel(collection);
  const alt =
    'alternativeTo' in entry.data && entry.data.alternativeTo
      ? `Alt to ${entry.data.alternativeTo}`
      : '';

  const font = 'font-family="Inter,Segoe UI,Arial,sans-serif"';
  const text = (value: string, y: number, size: number, fill: string, weight = 400) =>
    `<text x="80" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}" ${font}>${escapeXml(value)}</text>`;
  const nameSvg = nameLines.map((line, i) => text(line, 250 + i * 80, 72, '#f4f4f5', 700)).join('');
  const taglineTop = 250 + nameLines.length * 80;
  const taglineSvg = taglineLines.map((line, i) => text(line, taglineTop + i * 44, 32, '#c6c8ce')).join('');

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#08090a"/>
  <rect x="40" y="40" width="1120" height="550" rx="24" fill="#0f1012" stroke="#2a2b30"/>
  ${text('ToolHunt', 120, 30, '#82adff', 700)}
  ${nameSvg}
  ${taglineSvg}
  ${text([label, category, alt].filter(Boolean).join('  ·  '), 540, 26, '#969aa3')}
</svg>`;

  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
