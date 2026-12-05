let currentpg = window.location.pathname

if (currentpg.includes("questions.html")) {
    if (performance.getEntriesByType("navigation")[0].type === "reload") {
        window.location.href = "index.html";
    }
}
if (currentpg === "/" || currentpg.includes("index.html")) {
    let startExam = document.querySelector("#start")
    let stdName = document.querySelector("#name")

    startExam.addEventListener("click", () => {

        if (stdName.value.trim() === "") {
            return;
        }
        window.location.href = "questions.html";
    })
}
else if (currentpg.includes("questions.html")) {
    let timer = document.createElement("h2");
    let ques = document.createElement("div");
    let next = document.createElement("button");
    let prev = document.createElement("button");
    let gradeText = document.createElement("h2");
    let submit = document.createElement("button");
    submit.textContent = "Submit";
    submit.style.display = "none";
    prev.textContent = "Previous"
    prev.style.display = "none"
    next.textContent = "Next";
    let stdAns = [];
    let grade;
    let i = 0;
    let data;
    document.body.appendChild(timer);


    //get data
    async function getData() {
        let response = await fetch("data.json")
        let mydata = await response.json()
        return mydata;
    }

        // timer
    let tLeft = 2 * 60;
    let examTimer = setInterval(() => {
        let min = Math.floor(tLeft / 60)
        let sec = tLeft % 60;
        timer.textContent = `${String(min).padStart(2, 0)}:${String(sec).padStart(2, 0)}`
        tLeft--;
        if (tLeft < 0) {
            clearInterval(examTimer)
            timer.textContent = "Time's up"
            let selectedAns = document.querySelector('input[name="ans"]:checked');
            if (selectedAns) {
                stdAns[i] = [i + 1, selectedAns.value];
            }
            calcGrade();
            submit.disabled = true
            next.disabled = true
            prev.disabled = true
            document.querySelectorAll('input[name="ans"]').forEach(ele => {
                ele.disabled = true;
            })
        }
    }, 1000)

    //display first que
    
    async function displayFirstQues() {
        data = await getData()
        ques.innerHTML = `
        <h2>${data[0].id}. ${data[0].question}</h2>
        ${data[0].options.map(ele => `
        <input type="radio" id="${data[0].id}${ele}" value="${ele}" name="ans">
        <label for="${data[0].id}${ele}">${ele}</label>
     `).join("")}
    `
        document.body.appendChild(ques);
        document.body.appendChild(prev);
        document.body.appendChild(next);
        document.body.appendChild(submit);

        
    }
    displayFirstQues();




    //next button implementaion

    next.addEventListener("click", () => {
        let selectedAns = document.querySelector('input[name="ans"]:checked')
        if (!selectedAns) {
            alert("this question is required ");
            return;
        }
        stdAns[i] = [i + 1, selectedAns.value];
        i++;
        if (i >= data.length) {
            return;
        }
        prev.style.display = "inline"
        ques.innerHTML = `
        <h2>${data[i].id}. ${data[i].question}</h2>
        ${data[i].options.map(ele => `
        <input type="radio" id="${data[i].id}${ele}" value="${ele}"  name="ans">
        <label for="${data[i].id}${ele}">${ele}</label>
        `).join("")}
    `
        if (i === data.length - 1) {
            next.style.display = "none";
            submit.style.display = "inline"
        }


        if (stdAns[i]) {
            document.querySelector(
                `input[name="ans"][value="${stdAns[i][1]}"]`
            ).checked = true;
        }

    })

    //prev button implementaion
    prev.addEventListener("click", () => {
        let selectedAns = document.querySelector('input[name="ans"]:checked')
        if (selectedAns) {
            stdAns[i] = [i + 1, selectedAns.value];
        }
        i--;
        if (i === 0) {
            prev.style.display = "none"
        }
        submit.style.display = "none";
        next.style.display = "inline";
        ques.innerHTML = `
        <h2>${data[i].id}. ${data[i].question}</h2>
        ${data[i].options.map(ele => `
        <input type="radio" id="${data[i].id}${ele}" value="${ele}"  name="ans">
        <label for="${data[i].id}${ele}">${ele}</label>
        `).join("")}
    `
        if (stdAns[i]) {
            document.querySelector(
                `input[name="ans"][value="${stdAns[i][1]}"]`
            ).checked = true;
        }


    })

    //submit button implementaion
    submit.addEventListener("click", () => {
        let selectedAns = document.querySelector('input[name="ans"]:checked');

        if (!selectedAns) {
            alert("This question is required");
            return;
        }
        stdAns[i] = [i + 1, selectedAns.value];

        calcGrade()
        clearInterval(examTimer);
        submit.disabled = true
        next.disabled = true
        prev.disabled = true
        document.querySelectorAll('input[name="ans"]').forEach(ele => {
            ele.disabled = true;
        });

    })
    //calculate grade
    function calcGrade() {
        grade = 0;
        for (let j = 0; j < data.length; j++) {
            if (stdAns[j] && stdAns[j][1] == data[j].correctAnswer) {
                grade += 100 / data.length
            }
        }
        if (grade >= 50) {
            gradeText.textContent = `✔️ You Success! 
           Score= ${grade.toFixed(2)}%`
        } else gradeText.textContent = `✖️ You Fail!
         Score= ${grade.toFixed(2)}%`
        document.body.appendChild(gradeText)

        stdAns.forEach(element => {
            console.log(element)
        });
    }



}




