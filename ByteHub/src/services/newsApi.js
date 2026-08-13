const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

const API_URL = "https://api.currentsapi.services/v1/search";

// Cache للـ requests
const newsCache = new Map();

// Cache للـ requests اللي لسه شغالة
const pendingRequests = new Map();

export async function getNews(page = 1, pageSize = 20, keyword = "technology") {
  // مفتاح مميز لكل request
  const cacheKey = `${keyword}-${page}-${pageSize}`;

  // لو البيانات موجودة قبل كده
  if (newsCache.has(cacheKey)) {
    console.log("CACHE:", cacheKey);
    return newsCache.get(cacheKey);
  }

  // لو نفس الـ request شغال بالفعل
  if (pendingRequests.has(cacheKey)) {
    console.log("PENDING:", cacheKey);
    return pendingRequests.get(cacheKey);
  }

  const request = fetch(
    `${API_URL}?keywords=${encodeURIComponent(
      keyword,
    )}&language=en&page_number=${page}&page_size=${pageSize}`,
    {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    },
  )
    .then(async (response) => {
      if (!response.ok) {
        const errorData = await response.json();

        console.log("API ERROR:", errorData);

        throw new Error("Failed to fetch news");
      }

      const data = await response.json();

      console.log("API DATA:", data);

      const news = data.news || [];

      // نحفظ النتيجة في الـ cache
      newsCache.set(cacheKey, news);

      return news;
    })
    .finally(() => {
      // بعد انتهاء الـ request نشيله من pending
      pendingRequests.delete(cacheKey);
    });

  // نحفظ الـ Promise نفسه
  pendingRequests.set(cacheKey, request);

  return request;
}
