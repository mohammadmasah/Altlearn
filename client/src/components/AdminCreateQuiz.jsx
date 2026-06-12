import { useState} from 'react'
import { useParams, useNavigate } from "react-router-dom";
import axios from 'axios';
import Sidebar from './Sidebar'
import { IoArrowBackOutline } from 'react-icons/io5'


function AdminCreateQuiz () {
  const {courseId, lessonId} = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [passingScore, setPassingScore] = useState(80);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState("");

  const handleOptionChange = (index, value) => {
    const updateOption = [...options];
    updateOption[index] = value;
    setOptions(updateOption);
  };

  const handlePushQuestionToList = (e) => {
    e.preventDefault();
    if (!questionText.trim() || !correctAnswer) {
      setError("Please write a question and select the correct answer.");
      return;
    }
    const newQuestion = {
      question: questionText,
      options: [...options],
      correctAnswers: [correctAnswer],
    }
    setQuestions((prev) => [...prev, newQuestion]);

    setQuestionText("");
    setOptions(["", "", "", ""]);
    setCorrectAnswer("");
    setError("");
    setStatus("Question added to the temporary list!");
  };

  const handleFinalSubmit = async (e) => {
    e.preventDefault();
    if (questions.length === 0) {
      setError("Please add at least one question before publishing.");
      return;
    }
    setIsSubmitting(true);
    setError("");
    setStatus("");

    try {
      const token = localStorage.getItem("token");
      await axios.post("/api/quizzes", {
        title,
        courseId,
        lessonId: lessonId || null,
        passingScore: Number(passingScore),
        questions,
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        },
      });
      setStatus("Quiz created and published successfully!");
      setTitle("");
      setQuestions([]);
    } catch (error) {
      setError(error.response?.data?.message || "Failed to create quiz");
    } finally {
      setIsSubmitting(false);
    }
  };




  return(
   <div className="flex min-h-screen bg-gray-50">
      <Sidebar />

      <main className="flex-1 p-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-600 mb-6 cursor-pointer"
        >
          <IoArrowBackOutline size={18} /> Back
        </button>

        <div className="max-w-3xl mx-auto space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-4">
            <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">Create New Quiz</h2>
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Quiz Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="number"
                placeholder="Passing Score (e.g., 4)"
                value={passingScore}
                onChange={(e) => setPassingScore(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-md font-semibold text-gray-800">Write a Question</h3>
            <input
              type="text"
              placeholder="Enter question text here..."
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500"
            />

            <div className="grid grid-cols-2 gap-3">
              {options.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2 border rounded-lg px-3 py-2 bg-gray-50">
                  <input
                    type="radio"
                    name="correct_answer"
                    checked={correctAnswer === opt && opt !== ""}
                    disabled={opt === ""}
                    onChange={() => setCorrectAnswer(opt)}
                    className="h-4 w-4 text-blue-600 cursor-pointer"
                  />
                  <input
                    type="text"
                    placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                    value={opt}
                    onChange={(e) => handleOptionChange(idx, e.target.value)}
                    className="w-full text-xs bg-transparent focus:outline-none"
                  />
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handlePushQuestionToList}
              className="w-full bg-gray-800 text-white py-2 rounded-lg text-sm font-medium hover:bg-gray-900 transition cursor-pointer"
            >
              Add Question to Quiz List
            </button>
          </div>
          {questions.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-bold text-gray-700">Questions Added in this Batch ({questions.length})</h3>
              {questions.map((q, idx) => (
                <div key={idx} className="bg-white border p-4 rounded-xl shadow-xs">
                  <p className="text-sm font-semibold text-gray-800">{idx + 1}. {q.question}</p>
                  <p className="text-xs text-green-600 font-medium mt-1">✔ Correct Answer: {q.correctAnswers[0]}</p>
                </div>
              ))}

              <button
                type="button"
                onClick={handleFinalSubmit}
                disabled={isSubmitting}
                className="w-full bg-green-600 text-white py-3 rounded-xl font-bold hover:bg-green-700 transition flex items-center justify-center gap-2 shadow-md cursor-pointer"
              >
                {isSubmitting ? "Publishing..." : "Save & Publish Entire Quiz"}
              </button>
            </div>
          )}

          {status && <p className="text-green-600 text-sm font-medium text-center bg-green-50 p-2 rounded-full">{status}</p>}
          {error && <p className="text-red-600 text-sm font-medium text-center bg-red-50 p-2 rounded-full">{error}</p>}
        </div>
      </main>
    </div>
  )
}
export default AdminCreateQuiz