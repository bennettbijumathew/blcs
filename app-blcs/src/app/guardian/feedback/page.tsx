"use client";

import NavHeader from "@/components/guardian/common/header";
import Footer from "@/components/guardian/common/footer";
import { useState, useRef } from "react";
import Link from "next/link";
import Header from "@/components/guardian/common/header";

const FeedbackPage = () => {
  const [rating, setRating] = useState<number>(0);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: boolean }>({});
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const newErrors: { [key: string]: boolean } = {};
    let firstErrorField: HTMLElement | null = null;

    // Check for all required fields
    const requiredFields = [
      "satisfaction",
      "progress",
      "q0", "q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8",
    ];

    requiredFields.forEach((name) => {
      if (!formData.get(name)) {
        newErrors[name] = true;
        if (!firstErrorField) {
          firstErrorField = form.querySelector(`[name='${name}']`) as HTMLElement;
        }
      }
    });

    if (!formData.get("rating") && rating === 0) {
      newErrors["rating"] = true;
      if (!firstErrorField) {
        firstErrorField = form.querySelector("#rating-stars") as HTMLElement;
      }
    }

    const textAreas = form.querySelectorAll("textarea");
    textAreas.forEach((ta, idx) => {
      if (!(ta as HTMLTextAreaElement).value.trim()) {
        newErrors[`textarea${idx}`] = true;
        if (!firstErrorField) firstErrorField = ta;
      }
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: "smooth", block: "center" });
        firstErrorField.focus();
      }
      return;
    }

    setSubmitted(true);
    setRating(0);
    form.reset();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="flex-1 px-4 lg:px-20 py-6">
        <div className="mb-6 pb-4 border-b border-emerald-200">
          <h1 className="text-4xl font-extrabold text-emerald-900 mb-1 tracking-tight">Feedback Page</h1>
          <p className="text-emerald-700 font-semibold text-sm">Dashboard <span className="mx-1">&gt;</span> <span className="underline">Feedback</span></p>
        </div>

        <div className="bg-white p-8 rounded-xl shadow max-w-4xl mx-auto">
          {!submitted ? (
            <>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Feedback Form</h2>
              <form ref={formRef} className="space-y-6" onSubmit={handleSubmit}>
                <div>
                  <label className="block font-medium text-gray-700 mb-2">
                    How satisfied are you with your child’s overall experience at our language school? *
                  </label>
                  <div className="space-x-4">
                    {["Very Satisfied", "Somewhat Satisfied", "Very Little", "Not at All"].map((opt) => (
                      <label key={opt} className="inline-flex items-center">
                        <input type="radio" name="satisfaction" value={opt} className="mr-2" />
                        {opt}
                      </label>
                    ))}
                  </div>
                  {errors.satisfaction && <p className="text-red-600 text-sm mt-1">This field is required.</p>}
                </div>

                <div>
                  <label className="block font-medium text-gray-700 mb-2">
                    Are you seeing the progress you hoped for in your child’s language learning? Please explain. *
                  </label>
                  <div className="space-x-4 mb-2">
                    <label className="inline-flex items-center">
                      <input type="radio" name="progress" value="Yes" className="mr-2" /> Yes
                    </label>
                    <label className="inline-flex items-center">
                      <input type="radio" name="progress" value="No" className="mr-2" /> No
                    </label>
                  </div>
                  <textarea name="textarea0" placeholder="Enter your feedback here..." className="w-full border border-gray-300 rounded-md p-3" />
                  {(errors.progress || errors.textarea0) && <p className="text-red-600 text-sm mt-1">This field is required.</p>}
                </div>

                <div>
                  <label className="block font-medium text-gray-700 mb-2">
                    What do you value most about our community language school? *
                  </label>
                  <textarea name="textarea1" placeholder="Enter your feedback here..." className="w-full border border-gray-300 rounded-md p-3" />
                  {errors.textarea1 && <p className="text-red-600 text-sm mt-1">This field is required.</p>}
                </div>

                {["Are you likely to re-enrol your child for future terms/years?",
                  "Would you recommend our language school?",
                  "Do you feel the curriculum is engaging and appropriate for your child’s age and language level?",
                  "Are the learning materials effective and accessible?",
                  "Do you believe your child is being adequately challenged in their language learning?",
                  "Do you feel the instructors effectively communicate with students and parents?",
                  "Do you feel well-informed about school events, policies, and your child’s progress?",
                  "Is the registration process and administrative support efficient and helpful?",
                  "Do you feel our school provides a welcoming and inclusive environment for your child?"].map((question, index) => (
                  <div key={index}>
                    <label className="block font-medium text-gray-700 mb-2">{question}</label>
                    <div className="space-x-4">
                      <label className="inline-flex items-center">
                        <input type="radio" name={`q${index}`} value="Yes" className="mr-2" /> Yes
                      </label>
                      <label className="inline-flex items-center">
                        <input type="radio" name={`q${index}`} value="No" className="mr-2" /> No
                      </label>
                    </div>
                    {errors[`q${index}`] && <p className="text-red-600 text-sm mt-1">This field is required.</p>}
                  </div>
                ))}

                <div>
                  <label className="block font-medium text-gray-700 mb-2">
                    How would you describe your child’s instructor(s)?
                  </label>
                  <textarea name="textarea2" placeholder="Enter your feedback here..." className="w-full border border-gray-300 rounded-md p-3" />
                  {errors.textarea2 && <p className="text-red-600 text-sm mt-1">This field is required.</p>}
                </div>

                <div id="rating-stars">
                  <label className="block font-medium text-gray-700 mb-2">
                    How would you rate the clarity and frequency of communication from the school? From 1 to 10 stars
                  </label>
                  <div className="flex space-x-2">
                    {[...Array(10)].map((_, i) => (
                      <span
                        key={i}
                        onClick={() => setRating(i + 1)}
                        className={`text-2xl cursor-pointer ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  {errors.rating && <p className="text-red-600 text-sm mt-1">Please select a star rating.</p>}
                </div>

                <div>
                  <button
                    type="submit"
                    className="bg-emerald-700 text-white px-6 py-2 rounded-md hover:bg-emerald-800"
                  >
                    Submit Feedback
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="text-center space-y-6">
              <h2 className="text-2xl font-bold text-emerald-800">Thank you for your feedback!</h2>
              <p className="text-gray-700">We appreciate your time and effort in helping us improve.</p>
              <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-8 max-w-sm mx-auto">
                <Link href="/children" className="w-full sm:w-auto">
                  <span className="block w-full text-center bg-emerald-600 text-white px-6 py-2 rounded hover:bg-emerald-700">
                    Return to Childrens Page
                  </span>
                </Link>
                <button
                  onClick={() => setSubmitted(false)}
                  className="w-full sm:w-auto border border-emerald-600 text-emerald-700 px-6 py-2 rounded hover:bg-emerald-50"
                >
                  Submit Another Feedback
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default FeedbackPage;
