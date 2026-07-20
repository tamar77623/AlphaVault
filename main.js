// Start summoning the elements
let inp1 = document.getElementById('inp1');
let inp2 = document.getElementById('inp2');
let inp3 = document.getElementById('inp3');
let inp4 = document.getElementById('inp4');
let inp5 = document.getElementById('inp5');
let inp6 = document.getElementById('inp6');
let inp7 = document.getElementById('inp7');
let btn = document.getElementById('btn');
let h3 = document.getElementById('h3');
let select = document.getElementById('select');
let contanier = document.querySelectorAll(".contanier")[0];
let Dashboard = document.getElementById("Dashboard");
let header = document.getElementById('header');
let h4 = document.getElementById("h4");
let h2 = document.getElementById('h2');
let rest = document.getElementById("rest");
let span1 = document.getElementById('span1');
let span2 = document.getElementById('span2');
let span3 = document.getElementById('span3');
let span4 = document.getElementById("span4");
let rich;
let goal;
let Saving;
let Emergency;
// End summoning the elements

// دالة التنسيق المالي المتقدم مع فواصل الآلاف والرمز
function formatCurrency(number, currencyCode) {
    const currency = (currencyCode || localStorage.selectvalue || 'USD').toUpperCase();
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency,
        maximumFractionDigits: 0
    }).format(number);
}

function abbreviation(){
    setTimeout(() => {
        h3.innerText = '';
    }, 2000);
}

btn.onclick = function(){
    if(select.value === ''){h3.innerText = 'Please Choose your preferred currency in the app'; abbreviation(); return;}
    if(inp1.value === ''){h3.innerText = 'Please Enter the maximum financial goal'; abbreviation(); return;}
    if(inp2.value === ""){h3.innerText = 'Please Enter the time period in years'; abbreviation(); return;}
    if(inp3.value === ""){h3.innerText = 'Please Enter Available liquid balances'; abbreviation(); return;}
    if(inp4.value === ""){h3.innerText = 'Please Enter Total value of current investments'; abbreviation(); return;}
    if(inp5.value === ""){h3.innerText = 'Please Enter Total monthly income'; abbreviation(); return;}
    if(inp6.value === ""){h3.innerText = 'Please Enter Planned monthly investment rate'; abbreviation(); return;}
    if(inp7.value === ""){h3.innerText = 'Please Enter Estimated monthly expenses'; abbreviation(); return;}
    
    contanier.style.display = 'none';
    Dashboard.style.display = 'block';
    
    // حفظ البيانات في LocalStorage
    localStorage.selectvalue = select.value;
    localStorage.inp1value = inp1.value;
    localStorage.inp2value = inp2.value;
    localStorage.inp3value = inp3.value;
    localStorage.inp4value = inp4.value;
    localStorage.inp5value = inp5.value;
    localStorage.inp6value = inp6.value;
    localStorage.inp7value = inp7.value;
    
    calculateAndDisplay();
}

window.onload = function() {
    if (localStorage.selectvalue && localStorage.selectvalue !== '') {
        contanier.style.display = 'none';
        Dashboard.style.display = 'block';
        calculateAndDisplay();
    } else {
        contanier.style.display = 'block';
        Dashboard.style.display = 'none';
    }
}
function calculateAndDisplay() {
    const currentCurrency = localStorage.selectvalue;
    
    const goalTarget = Number(localStorage.inp1value);
    const plannedYears = Number(localStorage.inp2value);
    const liquid = Number(localStorage.inp3value);
    const currentInvestments = Number(localStorage.inp4value);
    const monthlyIncome = Number(localStorage.inp5value);
    const monthlyInvestRate = Number(localStorage.inp6value);
    const monthlyExpenses = Number(localStorage.inp7value);

    // 1. حساب الثروة الحالية وعرضها في الكارد الأول
    rich = liquid + currentInvestments;
    span1.innerText = formatCurrency(rich, currentCurrency);
    
    // 2. حساب المبلغ المتبقي وعرضه في الكارد الثاني
    goal = goalTarget - rich;
    span2.innerText = goal <= 0 ? "Goal Achieved!" : formatCurrency(goal, currentCurrency);
    
    // 3. حساب الادخار الصافي الشهري وعرضه في الكارد الثالث
    Saving = (rich - monthlyExpenses) + monthlyInvestRate;
    span3.innerText = formatCurrency(Saving, currentCurrency);
    
    // 4. حساب مقياس الأمان المالي بالأشهر فقط وعرضه في الكارد الرابع بنظافة
    Emergency = liquid / monthlyExpenses;
    const safetyMonths = Math.round(Emergency);
    span4.innerText = `${safetyMonths} Months`;

    // 5. حساب مقارنة الأداء وعرضها كرسالة استشارية فخمة أسفل الكارد الرابع (أو كارد الوقت)
    let performanceMessage = "";
    if (goal > 0 && Saving > 0) {
        const totalMonthsNeeded = Math.ceil(goal / Saving);
        const actualYears = totalMonthsNeeded / 12;
        const yearsDifference = Math.abs(actualYears - plannedYears).toFixed(1);
        
        if (actualYears <= plannedYears) {
            performanceMessage = `On Track! You will reach your goal ${yearsDifference} Years early.`;
        } else {
            performanceMessage = `Delayed! You need +${yearsDifference} additional Years based on current lifestyle.`;
        }
    } else if (goal <= 0) {
        performanceMessage = "Congratulations! Financial Goal Met.";
    } else {
        performanceMessage = "Alert: No monthly surplus to reach your goal.";
    }

    // هنا نقوم بضخ رسالة الأداء في كارد مقارنة الأداء لكي تظهر منفصلة وبشكل أنيق
    // تأكد من وجود عنصر بالـ HTML يحمل هذا الـ ID أو يمكنك وضعه أسفل الكروت
    let performanceElement = document.getElementById('performance-text');
    if(performanceElement) {
        performanceElement.innerText = performanceMessage;
    } else {
        // إذا لم يكن لديك عنصر منفصل، سنطبعها في الكونسول أو يمكنك دمجها في الـ Header
        console.log(performanceMessage);
    }

    // عرض الوقت والتاريخ الحاليين
    const now = new Date();
    const options = { year: 'numeric', month: 'long' };
    h4.innerText = now.toLocaleDateString('en-US', options);
    h2.innerText = currentCurrency.toUpperCase();
}
rest.onclick = function(){
    localStorage.clear();
    location.reload();
}