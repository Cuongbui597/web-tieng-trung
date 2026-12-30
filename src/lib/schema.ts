import 'server-only';
import { AUTHOR_INFO, SITE_ADDRESS, SITE_EMAIL, SITE_NAME, SITE_URL } from './constants';

export const BASE_URL = SITE_URL;
export const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.png`;
export const DEFAULT_LOGO_IMAGE = `${BASE_URL}/logo.png`;

export function absoluteUrl(input: unknown): string {
    if (!input) return BASE_URL;
    const value = String(input);
    if (value.startsWith('http://') || value.startsWith('https://')) return value;
    if (value.startsWith('/')) return `${BASE_URL}${value}`;
    return `${BASE_URL}/${value}`;
}

function stripMarkdown(markdown: unknown): string {
    const text = String(markdown ?? '');
    return text
        .replace(/!\[[^\]]*\]\([^)]*\)/g, '') // images
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1') // links -> keep label
        .replace(/^\s{0,3}#+\s+/gm, '') // headings
        .replace(/^\s*[-*+]\s+/gm, '') // unordered list markers
        .replace(/^\s*\d+\.\s+/gm, '') // ordered list markers
        .replace(/`{1,3}[^`]*`{1,3}/g, '') // inline code
        .replace(/\s+/g, ' ')
        .trim();
}

export function parseVndPrice(value: unknown): number | null {
    const str = String(value ?? '');
    const digits = str.replace(/[^0-9]/g, '');
    if (!digits) return null;
    const n = Number.parseInt(digits, 10);
    return Number.isFinite(n) ? n : null;
}

export function getFounderPersonSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Person',
        '@id': `${BASE_URL}/#founder`,
        name: AUTHOR_INFO.name,
        jobTitle: AUTHOR_INFO.role,
        url: `${BASE_URL}/gioi-thieu`,
        email: AUTHOR_INFO.email,
        telephone: '+84972910319',
        alumniOf: {
            '@type': 'CollegeOrUniversity',
            name: 'Trường Đại học Ngoại ngữ – Đại học Đà Nẵng',
        },
        knowsLanguage: ['vi', 'zh'],
        knowsAbout: [
            'Tiếng Trung thực chiến',
            'Luyện thi HSK 1-3',
            'HSK 6',
            'Tiếng Trung công xưởng giày da – may mặc',
            'Phiên dịch doanh nghiệp Đài Loan',
        ],
        worksFor: {
            '@id': `${BASE_URL}/#localbusiness`,
        },
        sameAs: [AUTHOR_INFO.zaloUrl],
    };
}

export function getLocalBusinessSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'EducationalOrganization',
        '@id': `${BASE_URL}/#localbusiness`,
        name: SITE_NAME,
        alternateName: 'Tiếng Trung HSK Việt',
        description:
            'Trung tâm đào tạo tiếng Trung thực chiến tại Đà Nẵng & Online toàn quốc: Luyện thi HSK 1–3, tiếng Trung công xưởng giày da – may mặc và giao tiếp văn phòng.',
        image: DEFAULT_OG_IMAGE,
        logo: {
            '@type': 'ImageObject',
            url: DEFAULT_LOGO_IMAGE,
            width: 512,
            height: 512,
        },
        url: BASE_URL,
        telephone: '+84972910319',
        email: SITE_EMAIL,
        priceRange: '1.600.000₫ - 2.400.000₫',
        founder: {
            '@id': `${BASE_URL}/#founder`,
            '@type': 'Person',
            name: AUTHOR_INFO.name,
            jobTitle: AUTHOR_INFO.role,
            alumniOf: 'Trường Đại học Ngoại ngữ – Đại học Đà Nẵng',
            knowsAbout: ['Tiếng Trung thực chiến', 'HSK 6', 'Phiên dịch Giày da Đài Loan', 'Đào tạo tiếng Trung'],
        },
        address: {
            '@type': 'PostalAddress',
            streetAddress: 'Xã Phú Ninh',
            addressLocality: 'Đà Nẵng',
            addressRegion: 'Đà Nẵng',
            postalCode: '550000',
            addressCountry: 'VN',
        },
        areaServed: [
            { '@type': 'City', name: 'Đà Nẵng' },
            { '@type': 'Country', name: 'Vietnam' },
        ],
        geo: {
            '@type': 'GeoCoordinates',
            latitude: 16.0471,
            longitude: 108.2068,
        },
        openingHoursSpecification: [
            {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
                opens: '08:00',
                closes: '20:00',
            },
        ],
        contactPoint: [
            {
                '@type': 'ContactPoint',
                telephone: '+84972910319',
                contactType: 'admissions',
                availableLanguage: ['Vietnamese', 'Chinese'],
                areaServed: 'VN',
            },
        ],
        sameAs: [AUTHOR_INFO.zaloUrl],
    };
}

export function getWebSiteSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        url: BASE_URL,
        name: SITE_NAME,
        alternateName: 'Tiếng Trung HSK Việt',
        inLanguage: 'vi-VN',
        publisher: { '@id': `${BASE_URL}/#localbusiness` },
    };
}

interface CollectionPageSchemaProps {
    url: string;
    name: string;
    description: string;
    items: Array<{ url: string; name: string }>;
}

export function getCollectionPageSchema({ url, name, description, items }: CollectionPageSchemaProps) {
    const pageUrl = absoluteUrl(url);
    return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        '@id': `${pageUrl}#collection`,
        url: pageUrl,
        name: String(name ?? ''),
        description: String(description ?? ''),
        inLanguage: 'vi-VN',
        isPartOf: { '@id': `${BASE_URL}/#website` },
        mainEntity: {
            '@type': 'ItemList',
            numberOfItems: items.length,
            itemListElement: items.map((item, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                url: absoluteUrl(item.url),
                name: item.name,
            })),
        },
    };
}

interface BreadcrumbItem {
    name: string;
    url: string;
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: absoluteUrl(item.url),
        })),
    };
}

interface CourseSchemaProps {
    url: string;
    name: string;
    description: string;
    courseCode?: string;
    educationalLevel?: string;
    sessions?: number;
    priceVnd?: number;
    teaches?: string[];
    image?: string;
}

export function getCourseSchema({
    url,
    name,
    description,
    courseCode,
    educationalLevel,
    sessions,
    priceVnd,
    teaches,
    image,
}: CourseSchemaProps) {
    const pageUrl = absoluteUrl(url);
    const totalHours = sessions ? Math.round(sessions * 1.5) : undefined;

    return {
        '@context': 'https://schema.org',
        '@type': 'Course',
        '@id': `${pageUrl}#course`,
        url: pageUrl,
        name: String(name ?? ''),
        description: stripMarkdown(description).slice(0, 500),
        courseCode: courseCode || undefined,
        educationalLevel: educationalLevel || undefined,
        inLanguage: ['vi', 'zh'],
        image: image ? absoluteUrl(image) : DEFAULT_OG_IMAGE,
        teaches: teaches && teaches.length > 0 ? teaches : undefined,
        provider: {
            '@type': 'EducationalOrganization',
            '@id': `${BASE_URL}/#localbusiness`,
            name: SITE_NAME,
            sameAs: BASE_URL,
        },
        hasCourseInstance: [
            {
                '@type': 'CourseInstance',
                courseMode: 'Online',
                courseWorkload: totalHours ? `PT${totalHours}H` : undefined,
                instructor: { '@id': `${BASE_URL}/#founder` },
            },
            {
                '@type': 'CourseInstance',
                courseMode: 'Onsite',
                courseWorkload: totalHours ? `PT${totalHours}H` : undefined,
                location: {
                    '@type': 'Place',
                    name: SITE_NAME,
                    address: SITE_ADDRESS,
                },
                instructor: { '@id': `${BASE_URL}/#founder` },
            },
        ],
        offers:
            typeof priceVnd === 'number'
                ? {
                    '@type': 'Offer',
                    category: 'Paid',
                    priceCurrency: 'VND',
                    price: String(priceVnd),
                    availability: 'https://schema.org/InStock',
                    url: `${BASE_URL}/hoc-phi`,
                    seller: { '@id': `${BASE_URL}/#localbusiness` },
                }
                : undefined,
    };
}

interface OfferCatalogCourse {
    name: string;
    url: string;
    description: string;
    priceVnd: number;
}

export function getOfferCatalogSchema(courses: OfferCatalogCourse[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'OfferCatalog',
        '@id': `${BASE_URL}/hoc-phi#catalog`,
        name: 'Bảng Học Phí Khóa Học Tiếng Trung HSK Việt',
        url: `${BASE_URL}/hoc-phi`,
        itemListElement: courses.map((c, idx) => ({
            '@type': 'Offer',
            position: idx + 1,
            priceCurrency: 'VND',
            price: String(c.priceVnd),
            availability: 'https://schema.org/InStock',
            url: absoluteUrl(c.url),
            itemOffered: {
                '@type': 'Course',
                name: c.name,
                description: c.description,
                url: absoluteUrl(c.url),
                provider: { '@id': `${BASE_URL}/#localbusiness` },
            },
        })),
    };
}

interface LearningResourceSchemaProps {
    url: string;
    name: string;
    description: string;
    educationalLevel?: string;
    timeRequired?: string;
    learningResourceType?: string;
}

export function getLearningResourceSchema({
    url,
    name,
    description,
    educationalLevel,
    timeRequired,
    learningResourceType = 'Lesson',
}: LearningResourceSchemaProps) {
    const pageUrl = absoluteUrl(url);
    return {
        '@context': 'https://schema.org',
        '@type': 'LearningResource',
        '@id': `${pageUrl}#resource`,
        url: pageUrl,
        name,
        description,
        learningResourceType,
        educationalLevel: educationalLevel || undefined,
        timeRequired: timeRequired || undefined,
        inLanguage: ['vi', 'zh'],
        isAccessibleForFree: true,
        image: DEFAULT_OG_IMAGE,
        author: { '@id': `${BASE_URL}/#founder` },
        provider: { '@id': `${BASE_URL}/#localbusiness` },
    };
}

interface WebApplicationSchemaProps {
    url: string;
    name: string;
    description: string;
    featureList?: string[];
}

export function getWebApplicationSchema({
    url,
    name,
    description,
    featureList,
}: WebApplicationSchemaProps) {
    const pageUrl = absoluteUrl(url);
    return {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        '@id': `${pageUrl}#webapp`,
        url: pageUrl,
        name,
        description,
        applicationCategory: 'EducationalApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript',
        inLanguage: ['vi', 'zh'],
        isAccessibleForFree: true,
        image: DEFAULT_OG_IMAGE,
        featureList: featureList && featureList.length > 0 ? featureList : undefined,
        offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'VND',
            availability: 'https://schema.org/InStock',
        },
        provider: { '@id': `${BASE_URL}/#localbusiness` },
    };
}

export function getAboutPageSchema(url = '/gioi-thieu', name = 'Giới Thiệu Trung Tâm Tiếng Trung HSK Việt') {
    const pageUrl = absoluteUrl(url);
    return {
        '@context': 'https://schema.org',
        '@type': 'AboutPage',
        '@id': `${pageUrl}#aboutpage`,
        url: pageUrl,
        name,
        inLanguage: 'vi-VN',
        isPartOf: { '@id': `${BASE_URL}/#website` },
        mainEntity: { '@id': `${BASE_URL}/#localbusiness` },
    };
}

export function getContactPageSchema() {
    const pageUrl = absoluteUrl('/lien-he');
    return {
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        '@id': `${pageUrl}#contactpage`,
        url: pageUrl,
        name: 'Liên Hệ Tuyển Sinh – Trung Tâm Tiếng Trung HSK Việt',
        inLanguage: 'vi-VN',
        isPartOf: { '@id': `${BASE_URL}/#website` },
        mainEntity: { '@id': `${BASE_URL}/#localbusiness` },
    };
}

interface BlogPostingSchemaProps {
    url: string;
    title: string;
    description?: string;
    image?: string;
    author?: string;
    datePublished?: string;
    dateModified?: string;
    keywords?: string[];
}

export function getBlogPostingSchema({
    url,
    title,
    description,
    image,
    author,
    datePublished,
    dateModified,
    keywords,
}: BlogPostingSchemaProps) {
    const pageUrl = absoluteUrl(url);
    const authorName = String(author || AUTHOR_INFO.name);
    const isFounder = authorName.toLowerCase().includes('hồng yên');

    return {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        '@id': `${pageUrl}#blogposting`,
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': pageUrl,
        },
        headline: String(title ?? ''),
        description: String(description ?? ''),
        image: [image ? absoluteUrl(image) : DEFAULT_OG_IMAGE],
        author: isFounder
            ? {
                '@id': `${BASE_URL}/#founder`,
                '@type': 'Person',
                name: AUTHOR_INFO.name,
                url: `${BASE_URL}/gioi-thieu`,
            }
            : {
                '@type': 'Person',
                name: authorName,
            },
        publisher: {
            '@type': 'Organization',
            '@id': `${BASE_URL}/#localbusiness`,
            name: SITE_NAME,
            logo: {
                '@type': 'ImageObject',
                url: DEFAULT_LOGO_IMAGE,
                width: 512,
                height: 512,
            },
        },
        datePublished: datePublished || undefined,
        dateModified: dateModified || datePublished || undefined,
        keywords: keywords && keywords.length > 0 ? keywords.join(', ') : undefined,
        inLanguage: 'vi-VN',
    };
}

interface FAQItem {
    question: string;
    answer: string;
}

export function getFAQSchema(faqs: FAQItem[]) {
    if (!Array.isArray(faqs) || faqs.length === 0) return null;

    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };
}

interface ProductSchemaProps {
    url: string;
    name: string;
    image?: string;
    description?: string;
    category?: string;
    priceVnd?: number;
}

export function getProductSchema({ url, name, image, description, category, priceVnd }: ProductSchemaProps) {
    const pageUrl = absoluteUrl(url);
    const cleanDescription = stripMarkdown(description).slice(0, 500);

    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        '@id': `${pageUrl}#product`,
        name: String(name ?? ''),
        url: pageUrl,
        image: image ? [absoluteUrl(image)] : [DEFAULT_OG_IMAGE],
        description: cleanDescription || undefined,
        sku: pageUrl.split('/').pop(),
        brand: { '@type': 'Brand', name: SITE_NAME },
        category: category ? String(category) : undefined,
        offers:
            typeof priceVnd === 'number'
                ? {
                    '@type': 'Offer',
                    url: pageUrl,
                    priceCurrency: 'VND',
                    price: String(priceVnd),
                    priceValidUntil: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString().split('T')[0],
                    availability: 'https://schema.org/InStock',
                    itemCondition: 'https://schema.org/NewCondition',
                    seller: { '@id': `${BASE_URL}/#localbusiness` },
                }
                : undefined,
    };
}

interface ServiceSchemaProps {
    url: string;
    name: string;
    image?: string;
    description?: string;
    serviceType?: string;
}

export function getServiceSchema({ url, name, image, description, serviceType }: ServiceSchemaProps) {
    const pageUrl = absoluteUrl(url);
    const cleanDescription = stripMarkdown(description).slice(0, 500);

    return {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: String(name ?? ''),
        url: pageUrl,
        image: image ? [absoluteUrl(image)] : [DEFAULT_OG_IMAGE],
        description: cleanDescription || undefined,
        serviceType: serviceType ? String(serviceType) : 'Đào tạo tiếng Trung',
        provider: { '@id': `${BASE_URL}/#localbusiness` },
        areaServed: [
            { '@type': 'City', name: 'Đà Nẵng' },
            { '@type': 'Country', name: 'Vietnam' },
        ],
        inLanguage: 'vi-VN',
    };
}

export function toJsonLd(schemaObject: any) {
    return JSON.stringify(schemaObject).replace(/</g, '\\u003c');
}
