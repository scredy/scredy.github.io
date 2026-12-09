// Reads src/data/products.csv (edit it in Excel or Google Sheets and save as CSV).
import raw from '../data/products.csv?raw';
import { photo } from './photo';

export type Product = {
  slug: string;
  category: string;
  name: string;
  fruit: string;
  form: string;
  short: string;
  cut: string;
  size: string;
  moisture: string;
  shelf_life: string;
  packaging: string;
  moq: string;
  certifications: string;
  image: string;
  spec_pdf: string;
};

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.some((c) => c.trim() !== '')) rows.push(row);
      row = [];
    } else cell += ch;
  }
  row.push(cell);
  if (row.some((c) => c.trim() !== '')) rows.push(row);
  return rows;
}

const [header, ...body] = parseCsv(raw.replace(/^﻿/, ''));
const keys = header.map((h) => h.trim());

export const products: Product[] = body.map((cells) => {
  const p: Record<string, string> = {};
  keys.forEach((k, i) => (p[k] = (cells[i] ?? '').trim()));
  p.image = photo(`products/${p.slug}`, p.image);
  return p as unknown as Product;
});

export const productsIn = (category: string) => products.filter((p) => p.category === category);

export const productUrl = (p: Product) => `/products/${p.category}/${p.slug}/`;

export const TBC = 'To be confirmed';
