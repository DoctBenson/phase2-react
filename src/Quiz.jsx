const questions = [
  {
    id: 1,
    question: 'What does HTML stand for?',
    options: [
      'Hyperlinks and Text Markup Language',
      'Hyper Text Markup Language',
      'Home Tool Markup Language',
      'Hypertext Machine Language',
    ],
    answer: 'Hyper Text Markup Language'
  },
  {
    id: 2,
    question: 'Which property is used to change the background color in CSS?',
    options: [
      'color',
      'bgcolor',
      'background-color',
      'background'
    ],
    answer: 'background-color'
  },  
  {
    id: 3,
    question: 'Which keyword is used to declare a variable that cannot be reassigned?',
    options: [
      'var',
      'let',
      'const',
      'fixed'
    ],
    answer: 'const'
  },
  {
   id: 4, 
   question: 'What does DOM stand for?',
   options: [
    'Document Object Model',
    'Data Object Management',
    'Document Oriented Model',
    'Digital Object Memory'
   ],

   answer: 'Document Object Model'
  
  },
  {
    id: 5, 
    question: 'When method adds an item to the end of an array?',
    options: [
      'push()',
      'pop()',
      'shift()',
      'add()'
    ],
    answer: 'push()'
  }

]

import { useState } from 'react'


function Quiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [showResult, setShowResult] = useState(false)

  const question = questions[currentQuestion]

  function handleAnswer(option) {
    setSelectedAnswer(option)
  }

  function handleNext() {
    if (selectedAnswer === question.answer) {
      setScore(score + 1)
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
    } else {
      setShowResult(true)
    }
  }

  if (showResult) {
    return (
      <div className="container">
        <h1>Quiz Complete!</h1>
        <p>Your score: {score} out of {questions.length}</p>
        <button onClick={() => {
          setCurrentQuestion(0)
          setSelectedAnswer(null)
          setScore(0)
          setShowResult(false)
        }}>Play Again</button>
      </div>
    )
  }

  return (
    <div className="container">
      <h2>Question {currentQuestion + 1} of {questions.length}</h2>
      <p>{question.question}</p>

      <div>
        {question.options.map((option) => (
          <button
            key={option}
            onClick={() => handleAnswer(option)}
            style={{
              backgroundColor: selectedAnswer === option ? '#e94560' : 'white',
              color: selectedAnswer === option ? 'white' : '#2c3e50',
              display: 'block',
              width: '100%',
              marginBottom: '10px'
            }}
          >
            {option}
          </button>
        ))}
      </div>

      <button
        onClick={handleNext}
        disabled={selectedAnswer === null}
      >
        {currentQuestion + 1 === questions.length ? 'Finish' : 'Next'}
      </button>

    </div>
  )
}

export default Quiz