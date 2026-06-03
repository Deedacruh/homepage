document.addEventListener('DOMContentLoaded', function() {
    const revealButton = document.getElementById("reveal");
    const revealedEntity = document.getElementById("revealed-entity");
    const alteredEntity = document.getElementById("altered-entity");
    if (revealButton && revealedEntity && alteredEntity) {
        revealButton.addEventListener('click', function() {
            revealedEntity.style.opacity = 1;
            alteredEntity.textContent =
                'It\'s not too nice but it gets the job done and I am proud of it!';
        });
    }
    const input = document.getElementById("input-puzzle");
    const submitButton = document.getElementById("submit-puzzle");
    const feedback = document.getElementById("feedback-puzzle");
    const correctAnswer = 'rc4';
    if (input && submitButton && feedback) {
        submitButton.addEventListener('click', function() {
            let userResponse = input.value.trim().toLowerCase();

            if (userResponse == correctAnswer) {
                input.style.backgroundColor = 'green';
                feedback.textContent = 'Correct!';
            } else {
                input.style.backgroundColor = 'red';
                feedback.textContent = 'Incorrect, the answer is Rc4';
            }
        });
    }
    let refutationButton = document.getElementById('refutation-puzzle');
    if (refutationButton) {
        refutationButton.addEventListener('click', function() {
            document.getElementById('carouselExampleIndicators').style.opacity = 1;
            document.getElementById('explanation-puzzle').style.opacity = 1;
        });
    }
    let japanHintButton1 = document.getElementById('japan-hint-1');
    if (japanHintButton1) {
        japanHintButton1.addEventListener('click', function() {
            document.getElementById('japan-explanation-1').style.opacity = 1;
        });
    }
    const japanInput = document.getElementById("japan-input-1");
    const japanSubmitButton = document.getElementById("japan-submit-1");
    const japanFeedback = document.getElementById("japan-feedback-1");
    const japanCorrectAnswer = 'mainichi';
    if (japanInput && japanSubmitButton && japanFeedback) {
        japanSubmitButton.addEventListener('click', function() {
            let japanUserResponse = japanInput.value.trim().toLowerCase();

            if (japanUserResponse == japanCorrectAnswer) {
                japanInput.style.backgroundColor = 'green';
                japanFeedback.textContent = 'Correct!';
            } else {
                japanInput.style.backgroundColor = 'red';
                japanFeedback.textContent = 'Incorrect, the answer is mainichi';
            }
        });
    }
    let multiChoiceJapan1 = document.querySelectorAll('.japan-multiple-choice-answer-1');
    let multiFeedbackJapan1 = document.querySelector('#japan-multi-feedback-1');
    for (let i = 0; i < multiChoiceJapan1.length; i++){
        multiChoiceJapan1[i].addEventListener('click', function() {
            for (let j = 0; j < multiChoiceJapan1.length; j++){
                multiChoiceJapan1[j].style.backgroundColor = '';
            }
            if (multiChoiceJapan1[i].classList.contains('correct-1')){
                multiChoiceJapan1[i].style.backgroundColor = 'green';
                multiFeedbackJapan1.textContent = 'Correct!';
            }
            else{
                multiChoiceJapan1[i].style.backgroundColor = 'red';
                multiFeedbackJapan1.textContent = 'Incorrect';
            }
        })
    }
    let japanHintButton2 = document.getElementById('japan-hint-2');
    if (japanHintButton2) {
        japanHintButton2.addEventListener('click', function() {
            document.getElementById('japan-explanation-2').style.opacity = 1;
        });
    }
    const japanInput2 = document.getElementById("japan-input-2");
    const japanSubmitButton2 = document.getElementById("japan-submit-2");
    const japanFeedback2 = document.getElementById("japan-feedback-2");
    const japanCorrectAnswer2 = 'yume';
    if (japanInput2 && japanSubmitButton2 && japanFeedback2) {
        japanSubmitButton2.addEventListener('click', function() {
            let japanUserResponse2 = japanInput2.value.trim().toLowerCase();

            if (japanUserResponse2 == japanCorrectAnswer2) {
                japanInput2.style.backgroundColor = 'green';
                japanFeedback2.textContent = 'Correct!';
            } else {
                japanInput2.style.backgroundColor = 'red';
                japanFeedback2.textContent = 'Incorrect, the answer is yume';
            }
        });
    }
    let multiChoiceJapan2 = document.querySelectorAll('.japan-multiple-choice-answer-2');
    let multiFeedbackJapan2 = document.querySelector('#japan-multi-feedback-2');
    for (let i = 0; i < multiChoiceJapan2.length; i++){
        multiChoiceJapan2[i].addEventListener('click', function() {
            for (let j = 0; j < multiChoiceJapan2.length; j++){
                multiChoiceJapan2[j].style.backgroundColor = '';
            }
            if (multiChoiceJapan2[i].classList.contains('correct-2')){
                multiChoiceJapan2[i].style.backgroundColor = 'green';
                multiFeedbackJapan2.textContent = 'Correct!';
            }
            else{
                multiChoiceJapan2[i].style.backgroundColor = 'red';
                multiFeedbackJapan2.textContent = 'Incorrect';
            }
        })
    }
    let imgSwitch1 = document.createElement("img");
    let multiChoiceHana1 = document.querySelectorAll('.hana-multiple-choice-answer-1');
    let multiFeedbackHana1 = document.querySelector('#hana-feedback-1');
    let multiFeedbackHanaImg = document.querySelector('#hana-feedback-image');
    for (let i = 0; i < multiChoiceHana1.length; i++){
        multiChoiceHana1[i].addEventListener('click', function() {
            for (let j = 0; j < multiChoiceHana1.length; j++){
                multiChoiceHana1[j].style.backgroundColor = '';
            }
            if (multiChoiceHana1[i].classList.contains('hana-correct-1')){
                multiChoiceHana1[i].style.backgroundColor = 'green';
                multiFeedbackHana1.textContent = 'Correct!';
                imgSwitch1.src = "mahinauwu.jpg";
                multiFeedbackHanaImg.appendChild(imgSwitch1)
            }
            else{
                multiChoiceHana1[i].style.backgroundColor = 'red';
                multiFeedbackHana1.textContent = 'Incorrect';
                imgSwitch1.src = "momoka.jpg";
                multiFeedbackHanaImg.appendChild(imgSwitch1)
            }
        })
    }
    let hanaHintButton = document.getElementById('hint-button-hana');
    if (hanaHintButton) {
        hanaHintButton.addEventListener('click', function() {
            document.getElementById('hint-reveal-hana').style.opacity = 1;
        });
    }
    let imgSwitch2 = document.createElement("img");
    let hanaFeedbackImg2 = document.getElementById("hana-feedback-img-2")
    const inputHana2 = document.getElementById("input-1-hana");
    const submitButtonHana2 = document.getElementById("submit-1-hana");
    const feedbackHana2 = document.getElementById("hana-feedback-2");
    const correctAnswerHana2 = 'mahina';
    if (inputHana2 && submitButtonHana2 && feedbackHana2) {
        submitButtonHana2.addEventListener('click', function() {
            let userResponseHana2 = inputHana2.value.trim().toLowerCase();

            if (userResponseHana2 == correctAnswerHana2) {
                inputHana2.style.backgroundColor = 'green';
                feedbackHana2.textContent = 'Correct!';
                imgSwitch2.src = "happyMahinaDesu.jpg";
                hanaFeedbackImg2.appendChild(imgSwitch2);
            } else {
                inputHana2.style.backgroundColor = 'red';
                feedbackHana2.textContent = 'Incorrect, the correct answer is Mahina';
                imgSwitch2.src = "1288e7ad4d6bc51999c0984c3523b63b.jpg";
                hanaFeedbackImg2.appendChild(imgSwitch2);
            }
        });
    }
    let hanaHintButton2 = document.getElementById('hint-button-hana-2');
    if (hanaHintButton2) {
        hanaHintButton2.addEventListener('click', function() {
            document.getElementById('hint-reveal-hana-2').style.opacity = 1;
        });
    }
    let imgSwitch3 = document.createElement("img");
    const inputHana3 = document.getElementById("input-2-hana");
    const submitButtonHana3 = document.getElementById("submit-2-hana");
    const feedbackHana3 = document.getElementById("hana-feedback-3");
    let hanaFeedbackImg3 = document.getElementById("hana-feedback-img-3")
    const correctAnswerHana3 = 'hana - blue jeans / the first take';
    if (inputHana3 && submitButtonHana3 && feedbackHana3) {
        submitButtonHana3.addEventListener('click', function() {
            let userResponseHana3 = inputHana3.value.trim().toLowerCase();

            if (userResponseHana3 == correctAnswerHana3) {
                inputHana3.style.backgroundColor = 'green';
                feedbackHana3.textContent = 'Oh nah man you\'re correct, how?? You\'re a real HONEY!';
                imgSwitch3.src = "09aa8656190500d1abbdd5f9beddf8d3.jpg";
                hanaFeedbackImg3.appendChild(imgSwitch3);
            } else {
                inputHana3.style.backgroundColor = 'red';
                feedbackHana3.textContent = 'Incorrect, the correct answer is \'HANA - Blue Jeans / THE FIRST TAKE\', I don\'t even blame you lol';
                imgSwitch3.src = "320269b9c76e323a6cef408640840802.jpg";
                hanaFeedbackImg3.appendChild(imgSwitch3);
            }
        });
    }
});
