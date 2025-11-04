import  { useEffect, useState } from "react";

type Article = {
  id: number;
  title: string;
  url: string;
  by: string;
  score: number;
};

export default function HackerNewsTop() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTopStories = async () => {
      try {
        // 1️⃣ Fetch the top story IDs
        const res = await fetch("https://hacker-news.firebaseio.com/v0/topstories.json");
        const ids: number[] = await res.json();

        // 2️⃣ Pick the first 10 IDs
        const top10 = ids.slice(0, 10);

        // 3️⃣ Fetch all article details in parallel
        const articlePromises = top10.map(async (id) => {
          const articleRes = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
          return articleRes.json();
        });

        const results = await Promise.all(articlePromises);
        setArticles(results);
      } catch (err) {
        console.error("Error fetching Hacker News articles:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTopStories();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen text-xl font-semibold">
        Loading top articles...
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto mt-10 px-4">
      <h1 className="text-2xl font-bold mb-6 text-center">Hacker News Top 10</h1>

      <ul className="space-y-5">
        {articles.map((article) => (
          <li
            key={article.id}
            className="border border-gray-300 rounded-xl p-4 shadow-sm hover:shadow-md transition"
          >
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg font-semibold text-blue-600 hover:underline"
            >
              {article.title}
            </a>
            <p className="text-sm text-gray-600 mt-1">
              by <span className="font-medium">{article.by}</span> | Score:{" "}
              <span className="font-medium">{article.score}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
