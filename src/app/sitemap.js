import { getAllArticles, getAllServices, policyPages } from '@/lib/server';
import { COURSES_DATA } from '@/lib/coursesData';
import { getAllLessons } from '@/lib/lessons';
import { SITE_URL } from '@/lib/constants';

export const revalidate = 86400;

export default async function sitemap() {
  const baseUrl = SITE_URL;
  const now = new Date();

  const staticPages = [
    { url: baseUrl, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${baseUrl}/khoa-hoc`, lastModified: now, changeFrequency: 'weekly', priority: 0.95 },
    { url: `${baseUrl}/hoc-phi`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/luyen-noi`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/tro-choi`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/kiem-tra-trinh-do`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/dang-ky`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    { url: `${baseUrl}/bai-viet`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/gioi-thieu`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/dich-vu`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/lien-he`, lastModified: now, changeFrequency: 'monthly', priority: 0.75 },
    { url: `${baseUrl}/su-menh`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/chinh-sach`, lastModified: now, changeFrequency: 'yearly', priority: 0.5 },
  ];

  const coursePages = COURSES_DATA.map((course) => ({
    url: `${baseUrl}${course.href}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  const lessons = (await getAllLessons()).map((lesson) => ({
    url: `${baseUrl}/bai-hoc/${lesson.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const articles = (await getAllArticles()).map((article) => {
    let date = new Date(article.updated || article.date);
    if (isNaN(date.getTime())) {
      date = now;
    }
    return {
      url: `${baseUrl}/bai-viet/${article.slug}`,
      lastModified: date,
      changeFrequency: 'monthly',
      priority: 0.8,
    };
  });

  const services = (await getAllServices()).map((service) => ({
    url: `${baseUrl}/dich-vu/${service.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const policies = policyPages.map((p) => ({
    url: `${baseUrl}/chinh-sach/${p.slug}`,
    lastModified: now,
    changeFrequency: 'yearly',
    priority: 0.4,
  }));

  return [
    ...staticPages,
    ...coursePages,
    ...lessons,
    ...articles,
    ...services,
    ...policies,
  ];
}
