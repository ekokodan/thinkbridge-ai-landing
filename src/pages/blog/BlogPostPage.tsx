import { useParams, Link, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowLeft, ArrowRight, User, Tag, Share2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getBlogPostBySlug, getRecentBlogPosts } from "@/data/blogPosts";
import { Helmet } from "@/components/seo/Helmet";
import { ArticleJsonLd, FAQJsonLd } from "@/components/seo/JsonLd";

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const relatedPosts = getRecentBlogPosts(3).filter(p => p.slug !== post.slug).slice(0, 2);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  };

  // Convert markdown-like content to HTML segments
  const renderContent = (content: string) => {
    const lines = content.trim().split("\n");
    const elements: JSX.Element[] = [];
    let currentList: string[] = [];
    let listType: "ul" | "ol" | null = null;
    let tableRows: string[][] = [];
    let inTable = false;
    let keyCounter = 0;

    const flushList = () => {
      if (currentList.length > 0 && listType) {
        const ListTag = listType;
        elements.push(
          <ListTag key={`list-${keyCounter++}`} className={listType === "ul" ? "list-disc pl-6 space-y-2 my-4 text-muted-foreground" : "list-decimal pl-6 space-y-2 my-4 text-muted-foreground"}>
            {currentList.map((item, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(item) }} />
            ))}
          </ListTag>
        );
        currentList = [];
        listType = null;
      }
    };

    const flushTable = () => {
      if (tableRows.length > 0) {
        const headerRow = tableRows[0];
        const dataRows = tableRows.slice(1).filter(row => !row.every(cell => cell.match(/^[-|:\s]+$/)));
        elements.push(
          <div key={`table-${keyCounter++}`} className="overflow-x-auto my-6">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  {headerRow.map((cell, i) => (
                    <th key={i} className="text-left py-3 px-4 font-semibold text-foreground">{cell.trim()}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dataRows.map((row, ri) => (
                  <tr key={ri} className="border-b border-gray-100">
                    {row.map((cell, ci) => (
                      <td key={ci} className="py-3 px-4 text-muted-foreground" dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(cell.trim()) }} />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableRows = [];
        inTable = false;
      }
    };

    const formatInlineMarkdown = (text: string): string => {
      return text
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        .replace(/`(.+?)`/g, '<code class="bg-gray-100 px-1.5 py-0.5 rounded text-sm font-mono">$1</code>');
    };

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();

      if (trimmed === "") {
        flushList();
        if (inTable) flushTable();
        continue;
      }

      // Table detection
      if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
        flushList();
        const cells = trimmed.split("|").filter(c => c.trim() !== "");
        if (!cells.every(c => c.trim().match(/^[-:\s]+$/))) {
          tableRows.push(cells);
          inTable = true;
        } else if (inTable) {
          tableRows.push(cells); // separator row
        }
        continue;
      } else if (inTable) {
        flushTable();
      }

      // Headings
      if (trimmed.startsWith("## ")) {
        flushList();
        const text = trimmed.replace(/^## /, "");
        elements.push(
          <h2 key={`h2-${keyCounter++}`} className="text-2xl font-bold text-foreground mt-10 mb-4" id={text.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}>
            {text}
          </h2>
        );
        continue;
      }

      if (trimmed.startsWith("### ")) {
        flushList();
        const text = trimmed.replace(/^### /, "");
        elements.push(
          <h3 key={`h3-${keyCounter++}`} className="text-xl font-semibold text-foreground mt-8 mb-3">
            {text}
          </h3>
        );
        continue;
      }

      // List items
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        if (listType !== "ul") {
          flushList();
          listType = "ul";
        }
        currentList.push(trimmed.replace(/^[-*] /, ""));
        continue;
      }

      if (trimmed.match(/^\d+\.\s/)) {
        if (listType !== "ol") {
          flushList();
          listType = "ol";
        }
        currentList.push(trimmed.replace(/^\d+\.\s/, ""));
        continue;
      }

      // Paragraph
      flushList();
      elements.push(
        <p key={`p-${keyCounter++}`} className="text-muted-foreground leading-relaxed my-4" dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(trimmed) }} />
      );
    }

    flushList();
    if (inTable) flushTable();
    return elements;
  };

  return (
    <div className="min-h-screen">
      <Helmet
        title={post.metaTitle}
        description={post.metaDescription}
        url={`https://thinkbridgetutoring.com/blog/${post.slug}`}
        type="article"
        image={post.featuredImage}
      />
      <ArticleJsonLd post={post} />
      {post.faqItems && post.faqItems.length > 0 && <FAQJsonLd items={post.faqItems} />}

      <Navbar />

      <main className="pt-24">
        {/* Article Header */}
        <section className="bg-gradient-to-br from-indigo-50 to-blue-50 py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
              >
                <ArrowLeft size={16} />
                Back to Blog
              </Link>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-thinkbridge-100 text-thinkbridge-700 font-medium">
                    <Tag size={14} />
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={14} />
                    {post.readTime}
                  </span>
                </div>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 leading-tight">
                  {post.title}
                </h1>

                <p className="text-lg text-muted-foreground mb-6">
                  {post.description}
                </p>

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-thinkbridge-600 flex items-center justify-center">
                      <User size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{post.author}</p>
                      <p className="text-xs text-muted-foreground">{post.authorRole}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar size={14} />
                    {formatDate(post.publishDate)}
                    {post.updatedDate && (
                      <span className="text-xs">(Updated {formatDate(post.updatedDate)})</span>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Featured Image */}
        <div className="container mx-auto px-4 -mt-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="rounded-xl overflow-hidden shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <img
                src={post.featuredImage}
                alt={post.featuredImageAlt}
                className="w-full aspect-[21/9] object-cover"
              />
            </motion.div>
          </div>
        </div>

        {/* Article Content */}
        <article className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto prose-container">
              {renderContent(post.content)}

              {/* Tags */}
              <div className="mt-12 pt-8 border-t">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map(tag => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* FAQ Section */}
        {post.faqItems && post.faqItems.length > 0 && (
          <section className="py-12 bg-slate-50">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold text-foreground mb-8">Frequently Asked Questions</h2>
                <div className="space-y-6">
                  {post.faqItems.map((faq, index) => (
                    <div key={index} className="bg-white rounded-xl p-6 shadow-sm">
                      <h3 className="font-semibold text-foreground mb-2">{faq.question}</h3>
                      <p className="text-muted-foreground">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="py-12">
            <div className="container mx-auto px-4">
              <div className="max-w-7xl mx-auto">
                <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Related Articles</h2>
                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                  {relatedPosts.map(relPost => (
                    <Link
                      key={relPost.slug}
                      to={`/blog/${relPost.slug}`}
                      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow group"
                    >
                      <div className="aspect-[16/9] overflow-hidden">
                        <img
                          src={relPost.featuredImage}
                          alt={relPost.featuredImageAlt}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                      <div className="p-5">
                        <h3 className="font-bold text-foreground group-hover:text-thinkbridge-600 transition-colors line-clamp-2">
                          {relPost.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{relPost.description}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-16 bg-thinkbridge-600">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Want Personalized Help?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Book a free demo session with one of our expert tutors. No commitment, no pressure.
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

export default BlogPostPage;
