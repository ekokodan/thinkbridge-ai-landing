import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, CheckCircle, BookOpen, GraduationCap, Target, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "@/components/seo/Helmet";

interface Question {
  id: number;
  type: "multiple-choice" | "translation" | "fill-blank";
  level: "A1" | "A2" | "B1" | "B2" | "C1";
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation?: string;
}

const questions: Question[] = [
  {
    id: 1,
    type: "multiple-choice",
    level: "A1",
    question: "Comment dit-on 'hello' en français?",
    options: ["Bonjour", "Au revoir", "Merci", "S'il vous plaît"],
    correctAnswer: "Bonjour",
    explanation: "'Bonjour' is the standard greeting meaning 'hello' or 'good day'."
  },
  {
    id: 2,
    type: "multiple-choice",
    level: "A1",
    question: "Quelle est la couleur du ciel?",
    options: ["Rouge", "Bleu", "Vert", "Jaune"],
    correctAnswer: "Bleu",
    explanation: "Le ciel est bleu (The sky is blue)."
  },
  {
    id: 3,
    type: "multiple-choice",
    level: "A1",
    question: "Je ___ français.",
    options: ["parle", "parles", "parlons", "parlent"],
    correctAnswer: "parle",
    explanation: "With 'je', we use the first person singular conjugation: parle."
  },
  {
    id: 4,
    type: "multiple-choice",
    level: "A2",
    question: "Hier, j'___ au cinéma.",
    options: ["suis allé", "vais aller", "aller", "allant"],
    correctAnswer: "suis allé",
    explanation: "The passé composé with 'aller' uses être: je suis allé."
  },
  {
    id: 5,
    type: "multiple-choice",
    level: "A2",
    question: "Elle a acheté ___ pommes.",
    options: ["de", "des", "les", "du"],
    correctAnswer: "des",
    explanation: "We use 'des' for an unspecified quantity of plural nouns."
  },
  {
    id: 6,
    type: "multiple-choice",
    level: "A2",
    question: "Je me suis levé ___ 7 heures.",
    options: ["à", "en", "dans", "pour"],
    correctAnswer: "à",
    explanation: "We use 'à' with specific times: à 7 heures."
  },
  {
    id: 7,
    type: "multiple-choice",
    level: "B1",
    question: "Si j'avais de l'argent, j'___ une maison.",
    options: ["achète", "achèterais", "ai acheté", "achetais"],
    correctAnswer: "achèterais",
    explanation: "This is a conditional sentence requiring the conditionnel présent."
  },
  {
    id: 8,
    type: "multiple-choice",
    level: "B1",
    question: "Il faut que tu ___ tes devoirs.",
    options: ["fais", "fasses", "ferais", "as fait"],
    correctAnswer: "fasses",
    explanation: "After 'il faut que', we use the subjonctif: que tu fasses."
  },
  {
    id: 9,
    type: "multiple-choice",
    level: "B1",
    question: "C'est le livre ___ je t'ai parlé.",
    options: ["que", "qui", "dont", "où"],
    correctAnswer: "dont",
    explanation: "We use 'dont' when the verb takes 'de' (parler de quelque chose)."
  },
  {
    id: 10,
    type: "multiple-choice",
    level: "B2",
    question: "Bien qu'il ___ fatigué, il a continué à travailler.",
    options: ["est", "soit", "était", "serait"],
    correctAnswer: "soit",
    explanation: "After 'bien que', we always use the subjonctif."
  },
  {
    id: 11,
    type: "multiple-choice",
    level: "B2",
    question: "Elle a dit qu'elle ___ le lendemain.",
    options: ["viendra", "viendrait", "vient", "venait"],
    correctAnswer: "viendrait",
    explanation: "In reported speech with a past main verb, future becomes conditionnel."
  },
  {
    id: 12,
    type: "multiple-choice",
    level: "B2",
    question: "À peine était-il arrivé ___ le téléphone a sonné.",
    options: ["que", "quand", "lorsque", "si"],
    correctAnswer: "que",
    explanation: "After 'à peine' with inversion, we use 'que' to introduce the next clause."
  },
  {
    id: 13,
    type: "multiple-choice",
    level: "C1",
    question: "Quoi qu'il ___, je ne changerai pas d'avis.",
    options: ["dit", "dise", "dira", "disait"],
    correctAnswer: "dise",
    explanation: "'Quoi que' is always followed by the subjonctif."
  },
  {
    id: 14,
    type: "multiple-choice",
    level: "C1",
    question: "Il s'en est fallu de peu qu'il ne ___ l'accident.",
    options: ["évite", "évitait", "évitât", "a évité"],
    correctAnswer: "évitât",
    explanation: "In formal/literary French, this construction uses the subjonctif imparfait."
  },
  {
    id: 15,
    type: "multiple-choice",
    level: "C1",
    question: "Force ___ de constater que les résultats sont décevants.",
    options: ["est", "soit", "était", "étant"],
    correctAnswer: "est",
    explanation: "'Force est de' is a fixed expression meaning 'one must acknowledge'."
  }
];

interface ResultLevel {
  level: string;
  description: string;
  recommendation: string;
  cefrLevel: string;
}

const levels: Record<string, ResultLevel> = {
  "A1": {
    level: "Beginner",
    cefrLevel: "A1",
    description: "You're at the beginning of your French journey. You can understand basic words and phrases.",
    recommendation: "Focus on building vocabulary, basic verb conjugations (présent), and essential phrases for everyday situations."
  },
  "A2": {
    level: "Elementary",
    cefrLevel: "A2",
    description: "You can handle simple, routine tasks and communicate in familiar situations.",
    recommendation: "Work on passé composé, imparfait, and expanding vocabulary. Practice reading simple texts and having basic conversations."
  },
  "B1": {
    level: "Intermediate",
    cefrLevel: "B1",
    description: "You can deal with most situations encountered while traveling. You can describe experiences and events.",
    recommendation: "Focus on the conditionnel, subjonctif, and complex sentence structures. Read authentic French content and practice expressing opinions."
  },
  "B2": {
    level: "Upper Intermediate",
    cefrLevel: "B2",
    description: "You can interact with native speakers fluently and spontaneously. You understand complex texts.",
    recommendation: "Refine your use of advanced tenses, idiomatic expressions, and nuanced vocabulary. Engage with French media and literature."
  },
  "C1": {
    level: "Advanced",
    cefrLevel: "C1",
    description: "You can express yourself fluently and spontaneously. You use language flexibly for social, academic, and professional purposes.",
    recommendation: "Focus on subtle nuances, literary devices, and professional/academic French. Consider preparing for DALF certification."
  }
};

const FrenchLevelTestPage = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [showEmailCapture, setShowEmailCapture] = useState(false);
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  const handleAnswer = (answer: string) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: answer });
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowEmailCapture(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResult = () => {
    let correctByLevel: Record<string, { correct: number; total: number }> = {
      "A1": { correct: 0, total: 0 },
      "A2": { correct: 0, total: 0 },
      "B1": { correct: 0, total: 0 },
      "B2": { correct: 0, total: 0 },
      "C1": { correct: 0, total: 0 }
    };

    questions.forEach(q => {
      correctByLevel[q.level].total++;
      if (answers[q.id] === q.correctAnswer) {
        correctByLevel[q.level].correct++;
      }
    });

    // Determine level based on performance
    if (correctByLevel["C1"].correct >= 2) return "C1";
    if (correctByLevel["B2"].correct >= 2 || (correctByLevel["B2"].correct >= 1 && correctByLevel["C1"].correct >= 1)) return "B2";
    if (correctByLevel["B1"].correct >= 2 || (correctByLevel["B1"].correct >= 1 && correctByLevel["B2"].correct >= 1)) return "B1";
    if (correctByLevel["A2"].correct >= 2 || (correctByLevel["A2"].correct >= 1 && correctByLevel["B1"].correct >= 1)) return "A2";
    return "A1";
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, this would send to a backend
    console.log("Email captured:", { email, name });
    setEmailSubmitted(true);
    setShowResult(true);
    setShowEmailCapture(false);
  };

  const skipEmail = () => {
    setShowResult(true);
    setShowEmailCapture(false);
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentQ = questions[currentQuestion];
  const selectedAnswer = answers[currentQ.id];
  const resultLevel = showResult ? calculateResult() : null;
  const resultData = resultLevel ? levels[resultLevel] : null;

  const correctCount = questions.filter(q => answers[q.id] === q.correctAnswer).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-50">
      <Helmet
        title="Free French Level Test | Discover Your CEFR Level | ThinkBridge"
        description="Take our free 5-minute French assessment to discover your CEFR level (A1-C1). Get personalized recommendations for your French learning journey."
        url="https://thinkbridgetutoring.com/french-level-test"
      />

      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            
            <AnimatePresence mode="wait">
              {!showResult && !showEmailCapture && (
                <motion.div
                  key="quiz"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  {/* Progress Bar */}
                  <div className="mb-8">
                    <div className="flex justify-between text-sm text-muted-foreground mb-2">
                      <span>Question {currentQuestion + 1} of {questions.length}</span>
                      <span>{Math.round(progress)}% complete</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-thinkbridge-600 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>

                  {/* Question Card */}
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                        currentQ.level === "A1" ? "bg-green-100 text-green-700" :
                        currentQ.level === "A2" ? "bg-blue-100 text-blue-700" :
                        currentQ.level === "B1" ? "bg-yellow-100 text-yellow-700" :
                        currentQ.level === "B2" ? "bg-orange-100 text-orange-700" :
                        "bg-red-100 text-red-700"
                      }`}>
                        Level {currentQ.level}
                      </span>
                    </div>

                    <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-6">
                      {currentQ.question}
                    </h2>

                    <div className="space-y-3">
                      {currentQ.options?.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => handleAnswer(option)}
                          className={`w-full p-4 rounded-xl text-left transition-all ${
                            selectedAnswer === option
                              ? "bg-thinkbridge-100 border-2 border-thinkbridge-600 text-thinkbridge-700"
                              : "bg-gray-50 border-2 border-transparent hover:bg-gray-100"
                          }`}
                        >
                          <span className="font-medium">{String.fromCharCode(65 + index)}.</span> {option}
                        </button>
                      ))}
                    </div>

                    {/* Navigation */}
                    <div className="flex justify-between mt-8">
                      <button
                        onClick={prevQuestion}
                        disabled={currentQuestion === 0}
                        className="flex items-center gap-2 px-4 py-2 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <ArrowLeft size={18} />
                        Previous
                      </button>
                      <button
                        onClick={nextQuestion}
                        disabled={!selectedAnswer}
                        className="flex items-center gap-2 px-6 py-2 bg-thinkbridge-600 text-white rounded-lg hover:bg-thinkbridge-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {currentQuestion === questions.length - 1 ? "See Results" : "Next"}
                        <ArrowRight size={18} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {showEmailCapture && (
                <motion.div
                  key="email"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-2xl shadow-lg p-8 text-center"
                >
                  <div className="w-16 h-16 bg-thinkbridge-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <GraduationCap className="w-8 h-8 text-thinkbridge-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Your results are ready!
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Enter your email to receive your detailed results and personalized study recommendations.
                  </p>
                  <form onSubmit={handleEmailSubmit} className="space-y-4 max-w-sm mx-auto">
                    <input
                      type="text"
                      placeholder="Your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-thinkbridge-500"
                    />
                    <input
                      type="email"
                      placeholder="Your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-thinkbridge-500"
                    />
                    <button
                      type="submit"
                      className="w-full bg-thinkbridge-600 text-white py-3 rounded-lg font-semibold hover:bg-thinkbridge-700 transition-colors"
                    >
                      Get My Results
                    </button>
                  </form>
                  <button
                    onClick={skipEmail}
                    className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Skip and see results
                  </button>
                </motion.div>
              )}

              {showResult && resultData && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* Result Card */}
                  <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
                    <div className="w-20 h-20 bg-thinkbridge-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <span className="text-3xl font-bold text-thinkbridge-600">{resultData.cefrLevel}</span>
                    </div>
                    <h2 className="text-3xl font-bold text-foreground mb-2">
                      {resultData.level}
                    </h2>
                    <p className="text-lg text-muted-foreground mb-4">
                      CEFR Level: {resultData.cefrLevel}
                    </p>
                    <p className="text-muted-foreground mb-6">
                      You got {correctCount} out of {questions.length} questions correct.
                    </p>
                    <div className="bg-slate-50 rounded-xl p-6 text-left">
                      <h3 className="font-semibold text-foreground mb-2">About your level</h3>
                      <p className="text-muted-foreground mb-4">{resultData.description}</p>
                      <h3 className="font-semibold text-foreground mb-2">Recommendation</h3>
                      <p className="text-muted-foreground">{resultData.recommendation}</p>
                    </div>
                  </div>

                  {/* CTA Card */}
                  <div className="bg-thinkbridge-600 rounded-2xl p-8 text-center text-white">
                    <h3 className="text-2xl font-bold mb-3">Ready to improve your French?</h3>
                    <p className="text-white/80 mb-6">
                      Book a free demo session with one of our French tutors. We'll create a personalized learning plan for your level.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Link
                        to="/book"
                        className="inline-flex items-center justify-center gap-2 bg-white text-thinkbridge-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                      >
                        Book Free Demo
                        <ArrowRight size={18} />
                      </Link>
                      <Link
                        to="/subjects"
                        className="inline-flex items-center justify-center gap-2 border border-white/30 text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                      >
                        Explore Subjects
                      </Link>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-xl p-5 text-center">
                      <BookOpen className="w-8 h-8 text-thinkbridge-600 mx-auto mb-3" />
                      <h4 className="font-semibold text-foreground mb-1">Curriculum-Aligned</h4>
                      <p className="text-sm text-muted-foreground">Sessions match your school's French program</p>
                    </div>
                    <div className="bg-white rounded-xl p-5 text-center">
                      <Target className="w-8 h-8 text-thinkbridge-600 mx-auto mb-3" />
                      <h4 className="font-semibold text-foreground mb-1">Personalized</h4>
                      <p className="text-sm text-muted-foreground">Every lesson targets your specific gaps</p>
                    </div>
                    <div className="bg-white rounded-xl p-5 text-center">
                      <Clock className="w-8 h-8 text-thinkbridge-600 mx-auto mb-3" />
                      <h4 className="font-semibold text-foreground mb-1">Flexible</h4>
                      <p className="text-sm text-muted-foreground">Online sessions at times that work for you</p>
                    </div>
                  </div>

                  {/* Retake */}
                  <div className="text-center">
                    <button
                      onClick={() => {
                        setCurrentQuestion(0);
                        setAnswers({});
                        setShowResult(false);
                        setEmailSubmitted(false);
                      }}
                      className="text-thinkbridge-600 hover:underline"
                    >
                      Retake the test
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FrenchLevelTestPage;
