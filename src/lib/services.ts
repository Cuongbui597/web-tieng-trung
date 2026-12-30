import 'server-only';

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { cache } from 'react';
import { unstable_cache } from 'next/cache';
import { getReadingStatsFromMarkdown } from './text';
import bundledServices from './bundledServices.json';

export interface Service {
    slug: string;
    title: string;
    excerpt: string;
    image?: string;
    bullets: string[];
    wordCount: number;
    readingMinutes: number;
    [key: string]: any;
}

interface BundledServiceItem {
    slug: string;
    data: Record<string, any>;
    content: string;
}

function stripLeadingH1(markdown: string): string {
    const lines = String(markdown ?? '').split(/\r?\n/);
    let i = 0;
    while (i < lines.length && lines[i].trim() === '') i++;
    if (i >= lines.length) return '';

    if (/^\s*#\s+/.test(lines[i])) {
        lines.splice(i, 1);
        while (i < lines.length && lines[i].trim() === '') lines.splice(i, 1);
    }

    return lines.join('\n');
}

function formatService(slug: string, data: Record<string, any>, rawContent: string) {
    const content = stripLeadingH1(rawContent);
    const bullets = Array.isArray(data.bullets) ? data.bullets : [];
    const excerpt = data.excerpt || data.description || '';
    const statsSource = [excerpt, ...bullets, content].filter(Boolean).join('\n\n');
    const stats = getReadingStatsFromMarkdown(statsSource);

    const serviceData: Service = {
        ...data,
        slug,
        title: data.title || '',
        excerpt,
        image: data.image || '',
        bullets,
        wordCount: stats.wordCount,
        readingMinutes: stats.minutes,
    };

    return { serviceData, content, stats };
}

export const getAllServices = cache(
    unstable_cache(
        async function getAllServices(): Promise<Service[]> {
            const folder = path.join(process.cwd(), 'src', 'content', 'services');

            if (fs.existsSync(folder)) {
                const files = fs.readdirSync(folder).filter((f) => f.endsWith('.md'));
                if (files.length > 0) {
                    return files
                        .map((file) => {
                            const raw = fs.readFileSync(path.join(folder, file), 'utf8');
                            const parsed = matter(raw);
                            const slug = parsed.data.slug || file.replace('.md', '');
                            return formatService(slug, parsed.data, parsed.content).serviceData;
                        })
                        .sort((a, b) => (a.title || '').localeCompare(b.title || '', 'vi'));
                }
            }

            // Fallback for serverless/Cloudflare Workers runtime without local fs
            return (bundledServices as BundledServiceItem[])
                .map((item) => formatService(item.slug, item.data || {}, item.content || '').serviceData)
                .sort((a, b) => (a.title || '').localeCompare(b.title || '', 'vi'));
        },
        ['services-list'],
        { tags: ['services'] }
    )
);

export const getServiceBySlug = cache(
    unstable_cache(
        async function getServiceBySlug(slug: string) {
            const file = path.join(process.cwd(), 'src', 'content', 'services', `${slug}.md`);

            if (fs.existsSync(file)) {
                const raw = fs.readFileSync(file, 'utf8');
                const parsed = matter(raw);
                const formatted = formatService(slug, parsed.data, parsed.content);
                return {
                    slug,
                    data: formatted.serviceData,
                    content: formatted.content,
                    stats: formatted.stats,
                };
            }

            const found = (bundledServices as BundledServiceItem[]).find((s) => s.slug === slug);
            if (!found) return null;

            const formatted = formatService(found.slug, found.data || {}, found.content || '');
            return {
                slug: found.slug,
                data: formatted.serviceData,
                content: formatted.content,
                stats: formatted.stats,
            };
        },
        ['service-by-slug'],
        { tags: ['services'] }
    )
);
