const questions = document.querySelectorAll('.questions')

const correctIncorrectModal = document.getElementById('correct-incorrect-modal')
const correctIncorrectModalHeader = document.querySelector('.correct-incorrect-modal-header')
const closeModalBtn = document.querySelector('.close-btn')
const h2 = document.createElement('h2')
let dataRow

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
    question.addEventListener('click', (e) => {
        dataRow = e.currentTarget.dataset.row

        let categoryName = getCategoryName(dataRow)

        h2.textContent = 'For ' + question.textContent + ' points from ' + categoryName + '... '
        correctIncorrectModalHeader.prepend(h2)

        correctIncorrectModal.showModal()
        currentQuestion = question

        possiblePoints = Number(question.textContent)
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

closeModalBtn.addEventListener('click', () => {
    correctIncorrectModal.close()
})

const getCategoryName = (dataRow) => {
    const allCategories = document.querySelectorAll('.col-title')
    let text = ''

    allCategories.forEach(category => {
        if (category.dataset.row === dataRow) {
            text = category.textContent
        }
    })

    return text
}