import { getLatestPosts } from "@/lib/posts";

export default function BlogSection() {
  const posts = getLatestPosts(3);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <section className="py-16 md:py-20">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-10">
          Updates & Notes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="border border-gray-200 rounded-lg p-6 hover:border-gray-300 transition-colors"
            >
              <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
              <p className="text-sm text-gray-500 mb-3">{formatDate(post.date)}</p>
              <p className="text-gray-600 leading-relaxed">{post.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

