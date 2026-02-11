let h2=document.getElementById("question");
// const btn = document.getElementById('submit-btn');

// const option = document.querySelectorAll('.option-item')

// const popup = document.getElementById("popup");
// const popupMessage = document.getElementById("popup-message");
// const closePopup = document.getElementById("close-popup");

// function showPopup(message) {
// popupMessage.textContent = message;
// popup.classList.add("show");
// }

// let currentquiz = 0;
// function loadQuestion(){
//     const q = quiz[currentquiz];
//     h2.innerText = q.text

//    q.answers.forEach((option,index)=>{

//     let selection = window[`option_${index +  1}`];
//      selection.innerText= option;

//      console.log(selection.value)
//     if(selection.innerText.length == 0){
//     }
//    })

//    btn.addEventListener("click",()=>{
//     let selected = document.querySelector('input[name="quiz"]:checked')
//     console.log(selected.value)
//     if(!selected){
//         showPopup(message);
//         closePopup.addEventListener("click", () => {
//         popup.classList.remove("show");
//     });
//     let userAns = selected.value;   
//     if(userAns === q.answers[correct_answer]){
//         alert("Correct!");
//         currentquiz++;
//     }
// }})
// }

    

    




// loadQuestion()




const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const submitBtn = document.getElementById("submit-btn");

let currentQuestion = 0;

function loadQuestion() {
    const q = quiz[currentQuestion];
    questionElement.textContent = q.question;
    optionsElement.innerHTML = "";

    q.answers.forEach((option, index) => {
        h2.innerText = q.text
        const div = document.createElement("div");
        div.classList.add("option-item");

        div.innerHTML = `
            <input type="radio" name="quiz" value="${option}">
            <label>${option}</label>
        `;

        optionsElement.appendChild(div);

    });
}

submitBtn.addEventListener("click", () => {
    const selected = document.querySelector('input[name="quiz"]:checked');

    if (!selected) {
        alert("Please select an option!");
        return;
    }

    let answer=selected.value;

    if (answer == quiz[currentQuestion].correct_answer) {
        alert("Correct!");
    } else {
        alert("Wrong!");
    }
});

loadQuestion();






