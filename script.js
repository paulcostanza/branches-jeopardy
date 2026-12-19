const questions = document.querySelectorAll('.questions')

const correctIncorrectModal = document.getElementById('correct-incorrect-modal')
const closeModalBtn = document.querySelector('.close-btn')

let uiScore = document.getElementById('score')
let correct = document.getElementById('correct-btn')
let incorrect = document.getElementById('incorrect-btn')
const correctIncorrectBtns = document.getElementById('correct-incorrect-btns')
let score = 0
let possiblePoints = 0
let isCorrect = undefined
let currentQuestion

uiScore.textContent = score


questions.forEach(question => {
    question.addEventListener('click', () => {
        correctIncorrectModal.showModal()
        currentQuestion = question

        possiblePoints = Number(question.textContent)

        // currentQuestion.classList.add('correct'

        // console.log(currentQuestion)

        closeModalBtn.addEventListener('click', () => {
            correctIncorrectModal.close()
        })
    })
})


correct.addEventListener('click', () => {
    score += possiblePoints
    currentQuestion.classList.add('correct')
    correctIncorrectModal.close()
    uiScore.textContent = score
})

incorrect.addEventListener('click', () => {
    score -= possiblePoints
    currentQuestion.classList.add('incorrect')
    correctIncorrectModal.close()
    uiScore.textContent = score
})