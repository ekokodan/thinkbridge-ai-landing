import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ArrowLeft, Calculator, BookOpen, Target, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "@/components/seo/Helmet";

interface Question {
  id: number;
  grade: string;
  topic: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

const questions: Question[] = [
  // Grade 4-5 level
  {
    id: 1,
    grade: "4-5",
    topic: "Place Value",
    question: "What is the value of the digit 7 in the number 47,382?",
    options: ["7", "70", "700", "7,000"],
    correctAnswer: "7,000",
    explanation: "The 7 is in the thousands place, so its value is 7 × 1,000 = 7,000."
  },
  {
    id: 2,
    grade: "4-5",
    topic: "Fractions",
    question: "Which fraction is equivalent to 2/4?",
    options: ["1/4", "1/2", "3/4", "2/8"],
    correctAnswer: "1/2",
    explanation: "2/4 simplifies to 1/2 when you divide both numerator and denominator by 2."
  },
  {
    id: 3,
    grade: "4-5",
    topic: "Multiplication",
    question: "What is 25 × 4?",
    options: ["80", "90", "100", "125"],
    correctAnswer: "100",
    explanation: "25 × 4 = 100. This is a key fact: 25 × 4 always equals 100."
  },
  // Grade 6-7 level
  {
    id: 4,
    grade: "6-7",
    topic: "Decimals",
    question: "What is 0.75 as a fraction in lowest terms?",
    options: ["75/100", "7/10", "3/4", "1/4"],
    correctAnswer: "3/4",
    explanation: "0.75 = 75/100 = 3/4 when simplified."
  },
  {
    id: 5,
    grade: "6-7",
    topic: "Percentages",
    question: "What is 20% of 80?",
    options: ["4", "16", "20", "40"],
    correctAnswer: "16",
    explanation: "20% of 80 = 0.20 × 80 = 16."
  },
  {
    id: 6,
    grade: "6-7",
    topic: "Integers",
    question: "What is (-5) + 8?",
    options: ["-13", "-3", "3", "13"],
    correctAnswer: "3",
    explanation: "Starting at -5 and adding 8 moves you 8 units right to +3."
  },
  // Grade 8-9 level
  {
    id: 7,
    grade: "8-9",
    topic: "Algebra",
    question: "Solve for x: 2x + 5 = 15",
    options: ["x = 5", "x = 10", "x = 7.5", "x = 20"],
    correctAnswer: "x = 5",
    explanation: "2x + 5 = 15 → 2x = 10 → x = 5."
  },
  {
    id: 8,
    grade: "8-9",
    topic: "Exponents",
    question: "What is 2³ × 2²?",
    options: ["4", "8", "16", "32"],
    correctAnswer: "32",
    explanation: "When multiplying same bases, add exponents: 2³ × 2² = 2⁵ = 32."
  },
  {
    id: 9,
    grade: "8-9",
    topic: "Geometry",
    question: "What is the area of a triangle with base 10 and height 6?",
    options: ["16", "30", "60", "120"],
    correctAnswer: "30",
    explanation: "Area = (1/2) × base × height = (1/2) × 10 × 6 = 30."
  },
  // Grade 10-11 level
  {
    id: 10,
    grade: "10-11",
    topic: "Quadratics",
    question: "Factor: x² - 9",
    options: ["(x-3)(x-3)", "(x+3)(x+3)", "(x-3)(x+3)", "(x-9)(x+1)"],
    correctAnswer: "(x-3)(x+3)",
    explanation: "This is a difference of squares: a² - b² = (a-b)(a+b). So x² - 9 = (x-3)(x+3)."
  },
  {
    id: 11,
    grade: "10-11",
    topic: "Functions",
    question: "If f(x) = 3x - 2, what is f(4)?",
    options: ["2", "10", "12", "14"],
    correctAnswer: "10",
    explanation: "f(4) = 3(4) - 2 = 12 - 2 = 10."
  },
  {
    id: 12,
    grade: "10-11",
    topic: "Trigonometry",
    question: "In a right triangle, if the opposite side is 3 and the hypotenuse is 5, what is sin(θ)?",
    options: ["3/4", "3/5", "4/5", "5/3"],
    correctAnswer: "3/5",
    explanation: "sin(θ) = opposite/hypotenuse = 3/5."
  }
];

interface GradeAnalysis {
  grade: string;
  correct: number;
  total: number;
  percentage: number;
}

const MathReadinessQuizPage = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [showResult, setShowResult] = useState(false);
  const [studentGrade, setStudentGrade] = useState("");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [showEmailCapture, setShowEmailCapture] = useState(false);
  const [showGradeSelect, setShowGradeSelect] = useState(true);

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

  const startQuiz = () => {
    setShowGradeSelect(false);
  };

  const analyzeResults = (): { gradeAnalysis: GradeAnalysis[]; level: string; gaps: string[] } => {
    const gradeGroups = ["4-5", "6-7", "8-9", "10-11"];
    const analysis: GradeAnalysis[] = gradeGroups.map(grade => {
      const gradeQuestions = questions.filter(q => q.grade === grade);
      const correct = gradeQuestions.filter(q => answers[q.id] === q.correctAnswer).length;
      return {
        grade,
        correct,
        total: gradeQuestions.length,
        percentage: (correct / gradeQuestions.length) * 100
      };
    });

    // Find gaps (topics where student got wrong answers)
    const gaps: string[] = [];
    questions.forEach(q => {
      if (answers[q.id] !== q.correctAnswer) {
        gaps.push(q.topic);
      }
    });

    // Determine overall level
    let level = "Grade 4-5";
    if (analysis[0].percentage >= 67 && analysis[1].percentage >= 67) {
      level = "Grade 8-9";
      if (analysis[2].percentage >= 67) {
        level = "Grade 10-11";
        if (analysis[3].percentage >= 67) {
          level = "Advanced";
        }
      }
    } else if (analysis[0].percentage >= 67) {
      level = "Grade 6-7";
    }

    return { gradeAnalysis: analysis, level, gaps };
  };

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email captured:", { email, name, grade: studentGrade });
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
  const results = showResult ? analyzeResults() : null;
  const correctCount = questions.filter(q => answers[q.id] === q.correctAnswer).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <Helmet
        title="Free Math Readiness Quiz | Test Your Child's Math Level | ThinkBridge"
        description="Discover your child's math strengths and gaps with our free 5-minute assessment. Get personalized recommendations for grades 4-12."
        url="https://thinkbridgetutoring.com/math-readiness-quiz"
      />

      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">

            <AnimatePresence mode="wait">
              {showGradeSelect && (
                <motion.div
                  key="grade-select"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="bg-white rounded-2xl shadow-lg p-8"
                >
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Calculator className="w-8 h-8 text-blue-600" />
                    </div>
                    <h1 className="text-3xl font-bold text-foreground mb-2">Math Readiness Quiz</h1>
                    <p className="text-muted-foreground">
                      This quick assessment covers math skills from grades 4-12. 
                      We'll identify strengths and areas that need attention.
                    </p>
                  </div>

                  <div className="space-y-4 mb-8">
                    <label className="block">
                      <span className="text-sm font-medium text-foreground">What grade is the student currently in?</span>
                      <select
                        value={studentGrade}
                        onChange={(e) => setStudentGrade(e.target.value)}
                        className="mt-1 w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="">Select grade...</option>
                        <option value="4">Grade 4</option>
                        <option value="5">Grade 5</option>
                        <option value="6">Grade 6</option>
                        <option value="7">Grade 7</option>
                        <option value="8">Grade 8</option>
                        <option value="9">Grade 9</option>
                        <option value="10">Grade 10</option>
                        <option value="11">Grade 11</option>
                        <option value="12">Grade 12</option>
                      </select>
                    </label>
                  </div>

                  <div className="bg-blue-50 rounded-xl p-4 mb-6">
                    <h3 className="font-medium text-foreground mb-2 flex items-center gap-2">
                      <AlertCircle size={18} className="text-blue-600" />
                      What to expect
                    </h3>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• 12 questions covering grades 4-12 concepts</li>
                      <li>• Takes about 5-10 minutes</li>
                      <li>• Identifies specific skill gaps</li>
                      <li>• Get personalized study recommendations</li>
                    </ul>
                  </div>

                  <button
                    onClick={startQuiz}
                    disabled={!studentGrade}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Start Quiz
                    <ArrowRight size={18} />
                  </button>
                </motion.div>
              )}

              {!showGradeSelect && !showResult && !showEmailCapture && (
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
                        className="h-full bg-blue-600 rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>

                  {/* Question Card */}
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                      <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
                        Grade {currentQ.grade}
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-700 text-xs">
                        {currentQ.topic}
                      </span>
                    </div>

                    <h2 className="text-xl md:text-2xl font-semibold text-foreground mb-6">
                      {currentQ.question}
                    </h2>

                    <div className="space-y-3">
                      {currentQ.options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => handleAnswer(option)}
                          className={`w-full p-4 rounded-xl text-left transition-all ${
                            selectedAnswer === option
                              ? "bg-blue-100 border-2 border-blue-600 text-blue-700"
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
                        className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Great job completing the quiz!
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Enter your email to receive a detailed report with personalized study recommendations.
                  </p>
                  <form onSubmit={handleEmailSubmit} className="space-y-4 max-w-sm mx-auto">
                    <input
                      type="text"
                      placeholder="Parent/Student name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="email"
                      placeholder="Your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="submit"
                      className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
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

              {showResult && results && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  {/* Summary Card */}
                  <div className="bg-white rounded-2xl shadow-lg p-8">
                    <div className="text-center mb-8">
                      <h2 className="text-3xl font-bold text-foreground mb-2">
                        Assessment Complete
                      </h2>
                      <p className="text-lg text-muted-foreground">
                        Score: {correctCount} / {questions.length} ({Math.round((correctCount/questions.length)*100)}%)
                      </p>
                      <div className="mt-4 inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-medium">
                        Working at: {results.level} level
                      </div>
                    </div>

                    {/* Grade Breakdown */}
                    <h3 className="font-semibold text-foreground mb-4">Performance by Grade Level</h3>
                    <div className="space-y-3 mb-8">
                      {results.gradeAnalysis.map(ga => (
                        <div key={ga.grade} className="flex items-center gap-4">
                          <span className="text-sm font-medium w-20">Grade {ga.grade}</span>
                          <div className="flex-1 h-4 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                ga.percentage >= 67 ? "bg-green-500" :
                                ga.percentage >= 33 ? "bg-yellow-500" : "bg-red-400"
                              }`}
                              style={{ width: `${ga.percentage}%` }}
                            />
                          </div>
                          <span className="text-sm text-muted-foreground w-16">{ga.correct}/{ga.total}</span>
                        </div>
                      ))}
                    </div>

                    {/* Gaps Identified */}
                    {results.gaps.length > 0 && (
                      <div className="bg-yellow-50 rounded-xl p-5 mb-6">
                        <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                          <AlertCircle size={18} className="text-yellow-600" />
                          Areas to Focus On
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {[...new Set(results.gaps)].map(gap => (
                            <span key={gap} className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm">
                              {gap}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* CTA Card */}
                  <div className="bg-blue-600 rounded-2xl p-8 text-center text-white">
                    <h3 className="text-2xl font-bold mb-3">Get Personalized Help</h3>
                    <p className="text-white/80 mb-6">
                      Our math tutors specialize in identifying and filling gaps. Book a free demo to see how we can help.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Link
                        to="/book"
                        className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                      >
                        Book Free Demo
                        <ArrowRight size={18} />
                      </Link>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-xl p-5 text-center">
                      <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                      <h4 className="font-semibold text-foreground mb-1">Gap-Focused</h4>
                      <p className="text-sm text-muted-foreground">We target exactly what your child needs</p>
                    </div>
                    <div className="bg-white rounded-xl p-5 text-center">
                      <Target className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                      <h4 className="font-semibold text-foreground mb-1">Curriculum-Aligned</h4>
                      <p className="text-sm text-muted-foreground">Sessions match your school's program</p>
                    </div>
                    <div className="bg-white rounded-xl p-5 text-center">
                      <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                      <h4 className="font-semibold text-foreground mb-1">Progress Tracking</h4>
                      <p className="text-sm text-muted-foreground">See measurable improvement</p>
                    </div>
                  </div>

                  {/* Retake */}
                  <div className="text-center">
                    <button
                      onClick={() => {
                        setCurrentQuestion(0);
                        setAnswers({});
                        setShowResult(false);
                        setShowGradeSelect(true);
                      }}
                      className="text-blue-600 hover:underline"
                    >
                      Retake the quiz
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

export default MathReadinessQuizPage;
