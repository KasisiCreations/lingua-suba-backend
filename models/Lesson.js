const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true }, // e.g., "basics_1"
  title: { type: String, required: true }, // e.g., "Greetings"
  content: [
    {
      type: { type: String, enum: ['word', 'phrase'] }, // word or phrase
      targetLanguage: { type: String, required: true }, // The word in the language being taught
      translation: { type: String, required: true }, // English translation
      audioUrl: { type: String } // You can add this later
    }
  ],
  questions: [
    {
      question: { type: String, required: true }, // e.g., "What is 'Hello' in English?"
      options: { type: [String], required: true }, // e.g., ["Hello", "Goodbye", "Yes"]
      correctAnswer: { type: String, required: true } // e.g., "Hello"
    }
  ]
});

module.exports = mongoose.model('Lesson', lessonSchema);
