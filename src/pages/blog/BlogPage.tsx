import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Search, Tag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { blogPosts, getAllCategories } from "@/data/blogPosts";
import { Helmet } from "@/components/seo/Helmet";

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(() => ["All", ...getAllCategories()], []);

  const filteredPosts = useMemo(() => {
    return blogPosts.filter(post => {
      const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch = searchQuery === "" || 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  return (
    <div className="min-h-screen">
      <Helmet
        title="Blog | ThinkBridge - Tutoring Tips, Study Guides & Education Insights"
        description="Expert articles on math tutoring, French learning, test preparation, and education strategies. Practical advice from experienced tutors for parents and students."
        url="https://thinkbridgetutoring.com/blog"
      />

      <Navbar />

      <main className="pt-24">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-indigo-50 to-blue-50 py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <motion.h1
                className="text-4xl md:text-5xl font-bold text-foreground mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                ThinkBridge Blog
              </motion.h1>
              <motion.p
                className="text-lg text-muted-foreground mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
              >
                Practical advice, study guides, and insights from experienced tutors. 
                Helping parents and students make informed education decisions.
              </motion.p>

              {/* Search */}
              <motion.div
                className="relative max-w-md mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-thinkbridge-500 focus:border-transparent"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Category Filters */}
        <section className="py-6 border-b bg-white sticky top-16 z-30">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-thinkbridge-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Blog Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              {filteredPosts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-muted-foreground text-lg">No articles found matching your search.</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredPosts.map((post, index) => (
                    <motion.article
                      key={post.slug}
                      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow group"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                    >
                      <Link to={`/blog/${post.slug}`}>
                        <div className="aspect-[16/9] overflow-hidden">
                          <img
                            src={post.featuredImage}
                            alt={post.featuredImageAlt}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                        </div>
                        <div className="p-6">
                          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-thinkbridge-50 text-thinkbridge-700 text-xs font-medium">
                              <Tag size={12} />
                              {post.category}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Calendar size={14} />
                              {formatDate(post.publishDate)}
                            </span>
                          </div>
                          <h2 className="text-xl font-bold text-foreground mb-2 group-hover:text-thinkbridge-600 transition-colors line-clamp-2">
                            {post.title}
                          </h2>
                          <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                            {post.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                              <Clock size={14} />
                              {post.readTime}
                            </span>
                            <span className="inline-flex items-center gap-1 text-sm font-medium text-thinkbridge-600 group-hover:gap-2 transition-all">
                              Read more <ArrowRight size={14} />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-thinkbridge-600">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Book a free demo session and see how personalized tutoring can transform your child's academic performance.
            </p>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 bg-white text-thinkbridge-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Book a Free Demo
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPage;
