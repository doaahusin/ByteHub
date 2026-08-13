import { useEffect, useState } from "react";
import { getNews } from "../services/newsApi";
import "./css/NewsSection.css";

function NewsSection() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "AI",
    "Technology",
    "Gadgets",
    "Cybersecurity",
    "Programming",
    "Startups",
    "Science",
    "Business",
  ];

  // الكلمات اللي هنبحث بيها في الـ API
  const keywordMap = {
    AI: "artificial intelligence",
    Technology: "technology",
    Gadgets: "gadgets",
    Cybersecurity: "cybersecurity",
    Programming: "programming",
    Startups: "startups",
    Science: "science",
    Business: "business",
  };

  // =================================
  // GET NEWS
  // =================================

  const fetchNews = async (category = "All") => {
    try {
      setLoading(true);
      setError("");

      // =========================
      // ALL NEWS
      // =========================

      if (category === "All") {
        const data = await getNews(1, 20, "technology");

        setNews(data);

        return;
      }

      // =========================
      // CATEGORY NEWS
      // =========================

      const keyword = keywordMap[category];

      const data = await getNews(1, 20, keyword);

      setNews(data);
    } catch (err) {
      console.error(err);

      setError(err.message);

      setNews([]);
    } finally {
      setLoading(false);
    }
  };

  // =================================
  // INITIAL FETCH
  // =================================

  useEffect(() => {
    fetchNews("All");
  }, []);

  // =================================
  // CATEGORY
  // =================================

  const handleCategory = (category) => {
    setActiveCategory(category);
    setShowAll(false);

    fetchNews(category);
  };

  // =================================
  // VIEW ALL
  // =================================

  const handleViewAll = () => {
    setShowAll((prev) => !prev);
  };

  // =================================
  // VISIBLE NEWS
  // =================================

  const visibleNews = showAll ? news : news.slice(0, 4);

  // =================================
  // LOADING
  // =================================

  if (loading) {
    return <p className="news-loading">Loading news...</p>;
  }

  // =================================
  // ERROR
  // =================================

  if (error) {
    return <p className="news-error">{error}</p>;
  }

  return (
    <section id="latest-news" className="news-section">
      {/* ================= HEADER ================= */}

      <div className="news-header">
        <div className="news-title">
          <span className="news-title-line"></span>

          <div>
            <h2>
              {activeCategory === "All"
                ? "Latest News"
                : `${activeCategory} News`}
            </h2>

            <p>
              {activeCategory === "All"
                ? "Stay updated with the latest technology news"
                : `Explore the latest ${activeCategory} news and updates`}
            </p>
          </div>
        </div>

        <button className="view-all-btn" onClick={handleViewAll}>
          {showAll ? "Show Less ↑" : "View All →"}
        </button>
      </div>

      {/* ================= CATEGORIES ================= */}

      <div id="categories" className="news-categories">
        {categories.map((category) => (
          <button
            key={category}
            className={`category-btn ${
              activeCategory === category ? "active" : ""
            }`}
            onClick={() => handleCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      {/* ================= NEWS GRID ================= */}

      <div className="news-grid">
        {visibleNews.length > 0 ? (
          visibleNews.map((article) => (
            <article className="news-card" key={article.id}>
              {/* IMAGE */}

              <div className="news-image">
                <img
                  src={article.image || "/default-news.jpg"}
                  alt={article.title}
                  onError={(e) => {
                    e.currentTarget.src = "/default-news.jpg";
                  }}
                />
              </div>

              {/* CONTENT */}

              <div className="news-content">
                {/* REAL API CATEGORY */}

                <span className="news-category">
                  {Array.isArray(article.category)
                    ? article.category[0]
                    : article.category || "General"}
                </span>

                {/* TITLE */}

                <h3>{article.title}</h3>

                {/* DESCRIPTION */}

                <p>{article.description}</p>

                {/* META */}

                <div className="news-meta">
                  <span>
                    {new Date(article.published).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>

                  <a
                    className="read-more"
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read More →
                  </a>
                </div>
              </div>
            </article>
          ))
        ) : (
          <p className="no-news">No {activeCategory} news found.</p>
        )}
      </div>
    </section>
  );
}

export default NewsSection;
