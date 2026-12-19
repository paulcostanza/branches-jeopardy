const questions = document.querySelectorAll('.questions')

const correctIncorrectModal = document.getElementById('correct-incorrect-modal')
const closeModalBtn = document.querySelector('.close-btn')

let uiScore = document.getElementById('score')
let correct = document.getElementById('correct-btn')
let incorrect = document.getElementById('incorrect-btn')
const correctIncorrectBtns = document.getElementById('correct-incorrect-btns')
let score = 0
let possiblePoints = 0

uiScore.textContent = score


questions.forEach(question => {
    question.addEventListener('click', () => {
        correctIncorrectModal.showModal()

        possiblePoints = Number(question.textContent)

        closeModalBtn.addEventListener('click', () => {
            correctIncorrectModal.close()
        })
    })
})


correct.addEventListener('click', () => {
    score += possiblePoints

    correctIncorrectModal.close()
    uiScore.textContent = score
})

incorrect.addEventListener('click', () => {
    score -= possiblePoints
    correctIncorrectModal.close()
    uiScore.textContent = score
})