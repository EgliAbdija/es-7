function showAnswer(n){
    let answer = document.getElementById(n)
    answer.classList.toggle("d-none")
    let question = document.getElementById("Q"+n)
    question.classList.toggle("fw-bold")
}