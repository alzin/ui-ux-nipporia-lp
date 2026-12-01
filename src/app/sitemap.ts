import { MetadataRoute } from 'next';
import { baseUrl } from '@/utils/baseUrl';
import { getAllBlogSlugs } from '@/utils/getBlog';
import { SUPPORTED_LANGUAGES } from '@/i18n/languageConfig';
import { localizePath } from '@/i18n/localizedPath';
import { FIELD_IDS } from '@/i18n/motion/types';

export default function sitemap(): MetadataRoute.Sitemap {
    const blogsData = getAllBlogSlugs();
    const now = new Date().toISOString();

    const staticPaths = [
        { path: '/', changeFrequency: 'daily' as const, priority: 1.0 },
        { path: '/blogs', changeFrequency: 'daily' as const, priority: 0.8 },
        ...FIELD_IDS.map((f) => ({ path: `/services/${f}`, changeFrequency: 'monthly' as const, priority: 0.8 })),
        { path: '/privacy-policy', changeFrequency: 'monthly' as const, priority: 0.4 },
        { path: '/terms-of-service', changeFrequency: 'monthly' as const, priority: 0.4 },
        { path: '/commerce-disclosure', changeFrequency: 'monthly' as const, priority: 0.4 },
        { path: '/business-overview', changeFrequency: 'monthly' as const, priority: 0.5 },
    ];

    const localizedStaticUrls: MetadataRoute.Sitemap = SUPPORTED_LANGUAGES.flatMap((lang) =>
        staticPaths.map(({ path, changeFrequency, priority }) => ({
            url: `${baseUrl}${localizePath(lang, path)}`,
            lastModified: now,
            changeFrequency,
            priority,
        }))
    );

    const localizedBlogUrls: MetadataRoute.Sitemap = SUPPORTED_LANGUAGES.flatMap((lang) =>
        blogsData.map((blog) => ({
            url: `${baseUrl}${localizePath(lang, `/blogs/${encodeURIComponent(blog.slug)}`)}`,
            lastModified: now,
            changeFrequency: 'weekly' as const,
            priority: 0.7,
        }))
    );

    // Website Care is one English page (canonical /en/website-care). The B and C
    // home styles point their canonical at the home page, so they are not listed.
    const careUrl: MetadataRoute.Sitemap = [
        { url: `${baseUrl}/en/website-care`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 },
    ];

    return [
        ...localizedStaticUrls,
        ...careUrl,
        ...localizedBlogUrls,
    ];
}