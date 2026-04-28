let currentQuestionIndex = 0;
let correctScore = 0;
let wrongScore = 0;
let questionsData = [];

// العناصر من HTML
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const correctScoreElement = document.getElementById('correct-score');
const wrongScoreElement = document.getElementById('wrong-score');
const currentNumElement = document.getElementById('current-question-num');
const totalNumElement = document.getElementById('total-questions');

// 1. جلب الأسئلة من ملف JSON
async function loadQuizData() {
    try {
        const response = await fetch('questions.json');
        questionsData = await response.json();
        totalNumElement.innerText = questionsData.length;
        showQuestion();
    } catch (error) {
        console.error("خطأ في تحميل ملف الأسئلة:", error);
        questionText.innerText = "فشل تحميل الأسئلة، تأكد من ملف JSON.";
    }
}

// 2. عرض السؤال والاختيارات
function showQuestion() {
    clearOptions();
    const currentQuestion = questionsData[currentQuestionIndex];
    
    // تحديث رقم السؤال والنص
    currentNumElement.innerText = currentQuestionIndex + 1;
    questionText.innerText = currentQuestion.question;

    // مصفوفة الحروف للترقيم (أ، ب، ج)
    const prefixes = ['أ', 'ب', 'ج'];

    // إنشاء أزرار الخيارات
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        
        // إضافة الحرف (أ، ب، ج) - يدعم حتى لو كان خيارين فقط
        button.setAttribute('data-prefix', prefixes[index] + " .");

        button.addEventListener('click', () => handleAnswer(button, currentQuestion.answer));
        optionsContainer.appendChild(button);
    });
}

// 3. تنظيف الخيارات السابقة
function clearOptions() {
    while (optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
    }
}

// 4. معالجة الإجابة (تغيير الألوان والعدادات)
function handleAnswer(selectedBtn, correctAnswer) {
    const allButtons = document.querySelectorAll('.option-btn');
    const isCorrect = selectedBtn.innerText === correctAnswer;

    if (isCorrect) {
        selectedBtn.classList.add('correct');
        correctScore++;
        correctScoreElement.innerText = correctScore;
    } else {
        selectedBtn.classList.add('wrong');
        wrongScore++;
        wrongScoreElement.innerText = wrongScore;

        // تمييز الإجابة الصحيحة بالأخضر حتى لو اختار المستخدم خطأ
        allButtons.forEach(btn => {
            if (btn.innerText === correctAnswer) {
                btn.classList.add('correct');
            }
        });
    }

    // تعطيل كل الأزرار لمنع الضغط المتكرر
    allButtons.forEach(btn => btn.disabled = true);

    // الانتقال للسؤال التالي بعد ثانية ونصف (1500 مللي ثانية)
    setTimeout(() => {
        if (currentQuestionIndex < questionsData.length - 1) {
            currentQuestionIndex++;
            showQuestion();
        } else {
            showFinalResult();
        }
    }, 1500);
}

// 5. عرض النتيجة النهائية
function showFinalResult() {
    questionText.innerText = "انتهى الاختبار!";
    optionsContainer.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <p>الأجوبة الصحيحة: ${correctScore}</p>
            <p>الأجوبة الخاطئة: ${wrongScore}</p>
            <button onclick="location.reload()" class="next-button">إعادة الاختبار</button>
        </div>
    `;
}

// تشغيل التطبيق
loadQuizData();
