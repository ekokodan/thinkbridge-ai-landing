import { useState } from "react";
import { motion } from "framer-motion";
import { Download, FileText, Calculator, BookOpen, ArrowRight, CheckCircle, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "@/components/seo/Helmet";

interface Resource {
  id: string;
  title: string;
  description: string;
  category: "Math" | "French" | "Test Prep" | "Study Skills";
  type: "Cheat Sheet" | "Study Guide" | "Practice Set" | "Checklist";
  gradeLevel: string;
  pages: number;
  icon: typeof FileText;
  popular?: boolean;
}

const resources: Resource[] = [
  {
    id: "algebra-cheat-sheet",
    title: "Essential Algebra Cheat Sheet",
    description: "All the formulas, properties, and rules you need for algebra success. Includes factoring patterns, equation solving steps, and common mistakes to avoid.",
    category: "Math",
    type: "Cheat Sheet",
    gradeLevel: "Grades 8-10",
    pages: 4,
    icon: Calculator,
    popular: true
  },
  {
    id: "french-verb-conjugation",
    title: "French Verb Conjugation Guide",
    description: "Complete conjugation tables for the 50 most common French verbs across all major tenses. Includes pronunciation tips and memory tricks.",
    category: "French",
    type: "Study Guide",
    gradeLevel: "All Levels",
    pages: 12,
    icon: BookOpen,
    popular: true
  },
  {
    id: "act-math-formulas",
    title: "ACT Math Formula Sheet",
    description: "Every formula you need to know for the ACT Math section, organized by topic. Includes geometry, algebra, and trigonometry.",
    category: "Test Prep",
    type: "Cheat Sheet",
    gradeLevel: "Grades 11-12",
    pages: 3,
    icon: FileText
  },
  {
    id: "fraction-mastery",
    title: "Fraction Mastery Workbook",
    description: "Step-by-step practice problems for adding, subtracting, multiplying, and dividing fractions. Includes answer key with explanations.",
    category: "Math",
    type: "Practice Set",
    gradeLevel: "Grades 4-6",
    pages: 15,
    icon: Calculator
  },
  {
    id: "french-immersion-survival",
    title: "French Immersion Parent Guide",
    description: "How to support your child in French Immersion when you don't speak French. Tips for homework help, reading support, and building confidence.",
    category: "French",
    type: "Study Guide",
    gradeLevel: "Parents",
    pages: 8,
    icon: BookOpen,
    popular: true
  },
  {
    id: "study-skills-checklist",
    title: "Effective Study Habits Checklist",
    description: "Research-backed study techniques for students. Includes time management tips, note-taking strategies, and test preparation methods.",
    category: "Study Skills",
    type: "Checklist",
    gradeLevel: "All Grades",
    pages: 5,
    icon: FileText
  },
  {
    id: "geometry-proofs",
    title: "Geometry Proofs Starter Pack",
    description: "Introduction to writing geometry proofs with worked examples. Covers two-column proofs, paragraph proofs, and common theorems.",
    category: "Math",
    type: "Study Guide",
    gradeLevel: "Grades 9-10",
    pages: 10,
    icon: Calculator
  },
  {
    id: "ap-calc-survival",
    title: "AP Calculus Survival Guide",
    description: "Key concepts, formulas, and problem-solving strategies for AP Calculus AB and BC. Includes FRQ tips and common mistakes.",
    category: "Test Prep",
    type: "Study Guide",
    gradeLevel: "Grade 12",
    pages: 20,
    icon: FileText
  }
];

const FreeResourcesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [downloadModal, setDownloadModal] = useState<Resource | null>(null);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [downloadComplete, setDownloadComplete] = useState(false);

  const categories = ["All", "Math", "French", "Test Prep", "Study Skills"];

  const filteredResources = selectedCategory === "All" 
    ? resources 
    : resources.filter(r => r.category === selectedCategory);

  const handleDownload = (resource: Resource) => {
    setDownloadModal(resource);
    setDownloadComplete(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to backend and trigger email
    console.log("Download requested:", { email, name, resource: downloadModal?.id });
    setDownloadComplete(true);
  };

  const closeModal = () => {
    setDownloadModal(null);
    setEmail("");
    setName("");
    setDownloadComplete(false);
  };

  return (
    <div className="min-h-screen">
      <Helmet
        title="Free Study Resources | Math, French & Test Prep Downloads | ThinkBridge"
        description="Download free study guides, cheat sheets, and practice materials for math, French, and test prep. Quality resources from experienced tutors."
        url="https://thinkbridgetutoring.com/resources"
      />

      <Navbar />

      <main className="pt-24">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-green-50 to-teal-50 py-16 md:py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-block px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4">
                  100% Free
                </span>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Free Study Resources
                </h1>
                <p className="text-lg text-muted-foreground mb-8">
                  Quality study materials created by experienced tutors. 
                  Download cheat sheets, guides, and practice sets for math, French, and more.
                </p>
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
                      ? "bg-green-600 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Resources Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredResources.map((resource, index) => {
                  const Icon = resource.icon;
                  return (
                    <motion.div
                      key={resource.id}
                      className="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                    >
                      <div className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            resource.category === "Math" ? "bg-blue-100" :
                            resource.category === "French" ? "bg-purple-100" :
                            resource.category === "Test Prep" ? "bg-orange-100" :
                            "bg-green-100"
                          }`}>
                            <Icon className={`w-6 h-6 ${
                              resource.category === "Math" ? "text-blue-600" :
                              resource.category === "French" ? "text-purple-600" :
                              resource.category === "Test Prep" ? "text-orange-600" :
                              "text-green-600"
                            }`} />
                          </div>
                          {resource.popular && (
                            <span className="px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full text-xs font-medium">
                              Popular
                            </span>
                          )}
                        </div>

                        <h3 className="text-lg font-bold text-foreground mb-2">
                          {resource.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                          {resource.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-4">
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                            {resource.type}
                          </span>
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                            {resource.gradeLevel}
                          </span>
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                            {resource.pages} pages
                          </span>
                        </div>

                        <button
                          onClick={() => handleDownload(resource)}
                          className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-2.5 rounded-lg font-medium hover:bg-green-700 transition-colors"
                        >
                          <Download size={18} />
                          Download Free
                        </button>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-r from-green-600 to-teal-600">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Want Personalized Help?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              These resources are great for self-study, but nothing beats one-on-one tutoring. 
              Book a free demo session to see how we can accelerate your learning.
            </p>
            <Link
              to="/book"
              className="inline-flex items-center gap-2 bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Book a Free Demo
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />

      {/* Download Modal */}
      {downloadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6"
          >
            {!downloadComplete ? (
              <>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Download: {downloadModal.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  Enter your email to receive the download link.
                </p>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <input
                    type="email"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                  >
                    <Mail size={18} />
                    Send Download Link
                  </button>
                </form>
                <button
                  onClick={closeModal}
                  className="w-full mt-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Cancel
                </button>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">
                  Check your email!
                </h3>
                <p className="text-muted-foreground mb-6">
                  We've sent the download link to {email}. Check your inbox (and spam folder, just in case).
                </p>
                <button
                  onClick={closeModal}
                  className="w-full bg-gray-100 text-foreground py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                >
                  Done
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default FreeResourcesPage;
