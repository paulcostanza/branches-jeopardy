# To Do list

Host setup
- how many columns - not sure if I need this
- name/title for each column. Add a max character limit so it fits inside the box

Points modal
- host clicks on question and modal pops up with a correct or incorrect button
- the host can click again, after correct/incorrect has been asigned, and change the score if need be. should add a property of graded. If graded then it is a redo
    - Undo points?
    - Yes please
    - No way!

Point titles
- need an undo button when title is green/red
    - hover over card and the message "Undo?" appears
    - if you click it the points get undone to the score, and the classes 'correct' and 'incorrect' are removed
- if category is finished, dark out the category tile title

Score card 
- shows...
    - current points
    - number of correct answers & incorrect answers
    - average points scored per question
    - percentage of questions correct

Modals
- I think I need to make these comically large

Style
- host modal
- correct/incorrect modal
- final jeopardy modal
- final joepardy question modal
- score card
- final jeopardy range input needs work

Long term to dos
- database: score total scores and dates. After a game has finished it gets added to a high score sheet. Will need to add a login for this.

Random
- make it full screen. Toggle on/off in score card section. Automatically launch after host sets up game.
- add confetti if at end of game the users are in the positives

How to Final Jeopary
- modal ask how much they want to wager
    - if score less than 1000, wager between 0 and 1000
    - else wager between 0 and score
    - slider or text input that work together
- buttons for correct and incorrect - already have
- after submit, display score and then ask if they want to play again
- if they do, restart with host-modal

What do I need for spacing for the game board
- Two main sections: tiles & score card
- Both need to strech from top to bottom
- Tiles need to strech horizonally while score card can be set at a specific width

TV testing
- how does this look when directly plugged into a tv?
- sizes and spaces are really important for the older crowd
    - may modal sizes bigger

Play again
- reset everything
    - points
    - category names
    - clear out category names inside of host-modal
    - grab h3's & label inside data-from-form
        - make them global
        - remove when they were added