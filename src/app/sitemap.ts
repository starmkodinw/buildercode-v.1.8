import type { MetadataRoute } from "next";
import { COIN_INFO_TH, COIN_INFO_EN } from "@/lib/coins";
import { getAllBlogPosts, getAllCategories } from "@/lib/blog";
import { getAllNews, getAllNewsCategories } from "@/lib/news";

const BASE_URL = "https://siamdex.com";

function categoryToSlug(cat: string) {
  return encodeURIComponent(cat.toLowerCase());
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BASE_URL;

  // 1. หน้าพื้นฐาน (Static Pages)
  const multilingualPages = ['', '/about', '/guide', '/news', '/blog', '/coins'].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    alternates: {
      languages: {
        th: `${baseUrl}${path}`,
        en: `${baseUrl}/en${path}`,
        lo: `${baseUrl}/lo${path}`,
        'x-default': `${baseUrl}${path}`,
      },
    },
  }));

  // 2. หน้าภาษาเดียว (Single Language)
  const singleLanguagePages = ['/trade', '/live'].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    alternates: {
      languages: {
        th: `${baseUrl}${path}`,
        'x-default': `${baseUrl}${path}`,
      },
    },
  }));

  // 3. หน้าเหรียญ (Coins)
  const coinPages = Object.keys(COIN_INFO_TH).map((coin) => {
    const symbol = coin.toLowerCase();
    return {
      url: `${baseUrl}/coins/${symbol}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          th: `${baseUrl}/coins/${symbol}`,
          en: `${baseUrl}/en/coins/${symbol}`,
          lo: `${baseUrl}/lo/coins/${symbol}`,
          'x-default': `${baseUrl}/coins/${symbol}`,
        },
      },
    };
  });

  // 4. หน้า Blog
  const blogPostsTH = getAllBlogPosts("th");
  const blogPages = blogPostsTH.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    alternates: {
      languages: {
        th: `${baseUrl}/blog/${post.slug}`,
        en: `${baseUrl}/en/blog/${post.slug}`,
        lo: `${baseUrl}/lo/blog/${post.slug}`,
        'x-default': `${baseUrl}/blog/${post.slug}`,
      },
    },
  }));

  // 5. หน้า Blog Category (ทุกภาษาใช้ category ภาษาอังกฤษเหมือนกัน)
  const blogCategories = getAllCategories("en");
  const blogCategoryPages = blogCategories.map((category) => ({
    url: `${baseUrl}/blog/category/${category.toLowerCase()}`,
    lastModified: new Date(),
    alternates: {
      languages: {
        th: `${baseUrl}/blog/category/${category.toLowerCase()}`,
        en: `${baseUrl}/en/blog/category/${category.toLowerCase()}`,
        lo: `${baseUrl}/lo/blog/category/${category.toLowerCase()}`,
        'x-default': `${baseUrl}/blog/category/${category.toLowerCase()}`,
      },
    },
  }));

  // 6. หน้า News
  const newsTH = getAllNews("th");
  const newsPages = newsTH.map((news) => ({
    url: `${baseUrl}/news/${news.slug}`,
    lastModified: new Date(news.publishedAt),
    alternates: {
      languages: {
        th: `${baseUrl}/news/${news.slug}`,
        en: `${baseUrl}/en/news/${news.slug}`,
        lo: `${baseUrl}/lo/news/${news.slug}`,
        'x-default': `${baseUrl}/news/${news.slug}`,
      },
    },
  }));

  // 7. หน้า News Category (ทุกภาษาใช้ category ภาษาอังกฤษเหมือนกัน)
  const newsCategories = getAllNewsCategories("en");
  const newsCategoryPages = newsCategories.map((category) => ({
    url: `${baseUrl}/news/category/${category}`,
    lastModified: new Date(),
    alternates: {
      languages: {
        th: `${baseUrl}/news/category/${category}`,
        en: `${baseUrl}/en/news/category/${category}`,
        lo: `${baseUrl}/lo/news/category/${category}`,
        'x-default': `${baseUrl}/news/category/${category}`,
      },
    },
  }));

  // 8. หน้า Coins Category
  const coinCategories = Array.from(
    new Set(Object.values(COIN_INFO_EN).map((coin) => coin.category))
  );
  const coinCategoryPages = coinCategories.map((category) => {
    const slug = categoryToSlug(category);
    return {
      url: `${baseUrl}/coins/category/${slug}`,
      lastModified: new Date(),
      alternates: {
        languages: {
          th: `${baseUrl}/coins/category/${slug}`,
          en: `${baseUrl}/en/coins/category/${slug}`,
          lo: `${baseUrl}/lo/coins/category/${slug}`,
          'x-default': `${baseUrl}/coins/category/${slug}`,
        },
      },
    };
  });

  return [
    ...multilingualPages,
    ...singleLanguagePages,
    ...coinPages,
    ...blogPages,
    ...newsPages,
    ...blogCategoryPages,
    ...newsCategoryPages,
    ...coinCategoryPages,
  ];
}