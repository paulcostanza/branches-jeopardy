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

// Host modal setup
const hostModal = document.getElementById('host-modal')
const hostModalForm = document.getElementById('host-modal-form')
let titleOne = document.getElementById('title-1')
let titleTwo = document.getElementById('title-2')
let titleThree = document.getElementById('title-3')
let titleFour = document.getElementById('title-4')
let titleFive = document.getElementById('title-5')
let titleSix = document.getElementById('title-6')

hostModal.showModal()

hostModalForm.addEventListener('submit', e => {
    e.preventDefault()

    titleOne.textContent = document.getElementById('category-1').value
    titleTwo.textContent = document.getElementById('category-2').value
    titleThree.textContent = document.getElementById('category-3').value
    titleFour.textContent = document.getElementById('category-4').value
    titleFive.textContent = document.getElementById('category-5').value
    titleSix.textContent = document.getElementById('category-6').value

    hostModal.close()
})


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