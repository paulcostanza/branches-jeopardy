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

let countdownToFinalJeopardy = 36 // should be 36 for the 36 tiles
const finalJeopardyModal = document.getElementById('final-jeopardy-modal')
const dataFromForm = document.getElementById('data-from-form')
let currWage = 0

// Calculate final jeopardy wage
const wageRange = document.getElementById('wager-range')
const wageExact = document.getElementById('wager-exact')
const wageError = document.getElementById('wage-error')
const minBet = 0
let maxBet = 0
let finalJeopardyWage = 0

const finalJeopardyQuestionModal = document.getElementById('final-jeopardy-quesiton-modal')
const finalJeopardyQuestionHeader = document.querySelector('.final-jeopardy-question-header')
const finalJeopardyCorrectBtn = document.getElementById('final-jeopardy-correct-btn')
const finalJeopardyIncorrectBtn = document.getElementById('final-jeopardy-incorrect-btn')

// website is loaded starts here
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
    checkCountdown()
})

incorrect.addEventListener('click', () => {
    score -= possiblePoints
    currentQuestion.classList.add('incorrect')
    correctIncorrectModal.close()
    uiScore.textContent = score
    checkCountdown()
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

const checkCountdown = () => {
    countdownToFinalJeopardy--

    if (countdownToFinalJeopardy === 0) {

        let maxWage = score > 1000 ? score : 1000
        const label = document.createElement('label')
        label.setAttribute('for', 'wager')
        label.textContent = `Wager between 0 - ${maxWage}`

        dataFromForm.prepend(label)

        wageRange.setAttribute('max', maxWage)
        wageExact.setAttribute('max', maxWage)

        maxBet = maxWage

        finalJeopardyModal.showModal()
    }
}

wageRange.addEventListener("input", () => {
    wageExact.value = wageRange.value
    clearError()
})

wageExact.addEventListener("input", () => {
    wageRange.value = wageExact.value
})

finalJeopardyModal.addEventListener('submit', e => {
    e.preventDefault()

    currWage = Number(wageExact.value)

    if (currWage < minBet || currWage > maxBet) {
        showError()
    } else {
        // launch question
        finalJeopardyModal.close()

        const h3 = document.createElement('h3')
        h3.textContent = `For ${currWage} points...`
        finalJeopardyQuestionHeader.append(h3)

        if (document.fullscreenElement) {
            fullScreenGameOver.hidden = false
        }

        finalJeopardyQuestionModal.showModal()
        finalJeopardyWage = currWage
    }
})

finalJeopardyCorrectBtn.addEventListener('click', () => {
    score += finalJeopardyWage
    finalJeopardyQuestionModal.close()
    finalScore.textContent = score
    gameOverModal.showModal()


    if (score > 0) {
        confetti()
    }

    console.log(gameOverModal)


})

finalJeopardyIncorrectBtn.addEventListener('click', () => {
    score -= finalJeopardyWage
    // add modal for final score
    finalJeopardyQuestionModal.close()
    finalScore.textContent = score

    if (score > 0) {
        confetti()
    }

    gameOverModal.showModal()


})

// This is an old function that is no longer applicable
// However, is the user sees it then something is really fucked up
const showError = () => {
    wageError.textContent = `Wage must be between 0 and ${maxBet}.`
    wageError.hidden = false
    wageError.classList.add('invalid')

}

const clearError = () => {
    wageError.hidden = true
    wageError.classList.remove('invalid')
}

const gameOverModal = document.getElementById('game-over-modal')
const finalScore = document.getElementById('final-score')
const playAgain = document.getElementById('play-again')

playAgain.addEventListener('click', () => {
    maxBet = 0
    finalJeopardyWage = 0
    uiScore.textContent = 0
    score = 0

    countdownToFinalJeopardy = 36 // change this for final board

    questions.forEach(question => {
        question.classList.remove('correct')
        question.classList.remove('incorrect')
    })

    gameOverModal.close()
    hostModal.showModal()
})

const fullScreen = document.getElementById('full-screen-in-total-score')
const fullScreenGameOver = document.getElementById('full-screen-in-game-over')
fullScreen.textContent = 'Enter full-screen'
fullScreen.classList.add('enter-full-screen')

fullScreen.addEventListener('click', () => {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch((err) => {
            console.error(`No full-screen available foo: ${err.message}`)
        })
        fullScreen.textContent = 'Exit full-screen'
        fullScreen.classList.add('exit-full-screen')
        fullScreen.classList.remove('enter-full-screen')
    } else {
        document.exitFullscreen()
        fullScreen.textContent = 'Enter full-screen'
        fullScreen.classList.add('enter-full-screen')
        fullScreen.classList.remove('exit-full-screen')
    }
})

fullScreenGameOver.addEventListener('click', () => {
    document.exitFullscreen()
    fullScreenGameOver.hidden = true
})