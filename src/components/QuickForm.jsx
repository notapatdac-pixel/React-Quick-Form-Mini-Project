import { useState } from 'react';

const movies = [
  { id: 'avatar', title: 'Avatar (2009)', director: 'James Cameron' },
  { id: 'inception', title: 'Inception (2010)', director: 'Christopher Nolan' },
  { id: 'interstellar', title: 'Interstellar (2014)', director: 'Christopher Nolan' },
  { id: 'shawshank', title: 'The Shawshank Redemption (1994)', director: 'Frank Darabont' },
  { id: 'pulp-fiction', title: 'Pulp Fiction (1994)', director: 'Quentin Tarantino' },
  { id: 'parasite', title: 'Parasite (2019)', director: 'Bong Joon-ho' },
];

function QuickForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    movie: '',
    comment: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'กรุณากรอกชื่อ';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'กรุณากรอกอีเมล';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'กรุณากรอกอีเมลที่ถูกต้อง';
    }

    // Movie validation
    if (!formData.movie) {
      newErrors.movie = 'กรุณาเลือกหนังที่คุณชอบ';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      movie: '',
      comment: '',
    });
    setErrors({});
    setSubmitSuccess(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitSuccess(true);
    setIsSubmitting(false);
  };

  const selectedMovie = movies.find((m) => m.id === formData.movie);
  const movieTitleOnly = selectedMovie ? selectedMovie.title.split(' (')[0] : '';

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Purple Header */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-t-lg px-6 py-4 flex items-center gap-3">
        <svg
          className="w-6 h-6 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
          />
        </svg>
        <h2 className="text-xl font-bold text-white">Movie Survey</h2>
      </div>

      <div className="bg-white rounded-b-lg shadow-lg p-8">
        {submitSuccess ? (
          // Results View
          <div className="space-y-6">
            {/* Success Message */}
            <div className="p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg flex items-center gap-2">
              <svg
                className="w-5 h-5 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <p className="font-semibold">ส่งแบบสำรวจสำเร็จ!</p>
            </div>

            {/* Submitted Data */}
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                <span className="text-sm font-medium text-gray-600">ชื่อ:</span>
                <span className="text-base text-gray-800">{formData.name}</span>
              </div>

              <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                <span className="text-sm font-medium text-gray-600">อีเมล:</span>
                <span className="text-base text-gray-800">{formData.email}</span>
              </div>

              <div className="flex justify-between items-center border-b border-gray-200 pb-3">
                <span className="text-sm font-medium text-gray-600">หนังที่เลือก:</span>
                {selectedMovie && (
                  <span className="text-base font-medium text-purple-600">{movieTitleOnly}</span>
                )}
              </div>
            </div>

            {/* New Survey Button */}
            <div className="pt-4">
              <button
                type="button"
                onClick={handleReset}
                className="w-full py-3 px-6 rounded-lg font-semibold text-white bg-gray-700 hover:bg-gray-800 active:bg-gray-900 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                ทำแบบสำรวจใหม่
              </button>
            </div>
          </div>
        ) : (
          // Form View
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                ชื่อ <span className="text-red-500">*</span>
              </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.name ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="กรุณากรอกชื่อ"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name}</p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              อีเมล <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                errors.email ? 'border-red-500' : 'border-gray-300'
              }`}
              placeholder="กรุณากรอกอีเมล"
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">{errors.email}</p>
            )}
          </div>

          {/* Movie Selection Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              เลือกหนังที่คุณชอบ <span className="text-red-500">*</span>
            </label>
            <div className="space-y-3">
              {movies.map((movie) => (
                <label
                  key={movie.id}
                  className={`flex items-start p-4 border rounded-lg cursor-pointer transition-all ${
                    formData.movie === movie.id
                      ? 'border-blue-500 bg-blue-50'
                      : errors.movie
                      ? 'border-red-300 hover:border-red-400'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <input
                    type="radio"
                    name="movie"
                    value={movie.id}
                    checked={formData.movie === movie.id}
                    onChange={handleChange}
                    className="mt-1 mr-3 h-4 w-4 text-blue-600 focus:ring-blue-500"
                  />
                  <div className="flex-1">
                    <div className="font-medium text-gray-800">{movie.title}</div>
                    <div className="text-sm text-gray-600">Director: {movie.director}</div>
                  </div>
                </label>
              ))}
            </div>
            {errors.movie && (
              <p className="mt-2 text-sm text-red-500">{errors.movie}</p>
            )}
          </div>

          {/* Comment Field */}
          <div>
            <label
              htmlFor="comment"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              ความคิดเห็นเกี่ยวกับหนัง
            </label>
            <textarea
              id="comment"
              name="comment"
              value={formData.comment}
              onChange={handleChange}
              rows="5"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              placeholder="กรุณากรอกความคิดเห็นของคุณ"
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              type="button"
              onClick={handleReset}
              className="flex-1 py-3 px-6 rounded-lg font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 active:bg-gray-300 transition-all duration-200 border border-gray-300"
            >
              รีเซ็ต
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold text-white transition-all duration-200 ${
                isSubmitting
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800 shadow-md hover:shadow-lg'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  กำลังส่ง...
                </span>
              ) : (
                'ส่งแบบสำรวจ'
              )}
            </button>
          </div>
        </form>
        )}
      </div>
    </div>
  );
}

export default QuickForm;
