let students = [];

function grade(total){
  if(total <= 39) return "راسب";
  if(total <= 44) return "ضعيف";
  if(total <= 49) return "قيد";
  if(total <= 59) return "مقبول";
  if(total <= 69) return "متوسط";
  if(total <= 79) return "جيد";
  if(total <= 89) return "جيدجدا";
  return "امتياز";
}

function saveStudent(){
  let name = document.getElementById("name").value;

  let mid = +document.getElementById("mid").value;
  let quiz = +document.getElementById("quiz").value;
  let attendance = +document.getElementById("attendance").value;
  let reports = +document.getElementById("reports").value;
  let midPractical = +document.getElementById("midPractical").value;
  let finalTheory = +document.getElementById("finalTheory").value;
  let finalPractical = +document.getElementById("finalPractical").value;

  if(name == ""){
    alert("اكتب اسم الطالب");
    return;
  }

  let total = mid + quiz + attendance + reports + midPractical + finalTheory + finalPractical;

  let g = grade(total);

  students.push({name,total,g});

  render();
}

function render(){
  let table = document.getElementById("table");
  if(!table) return; 
  table.innerHTML = "";

  students.forEach(s=>{
    let color = "white"; 
    if(s.total <= 39) color = "#ff4d4d";      
    else if(s.total <= 44) color = "#ffa500"; 
    else if(s.total <= 49) color = "#ffff00"; 
    else if(s.total <= 59) color = "#00ceff"; 
    else if(s.total <= 69) color = "#32ff7e"; 
    else if(s.total <= 79) color = "#7efff5"; 
    else if(s.total <= 89) color = "#18dcff"; 
    else color = "#fffa65";                   

    table.innerHTML += `
      <tr>
        <td>${s.name}</td>
        <td>${s.total}</td>
        <td style="color: ${color} !important; font-weight: bold;">${s.g}</td> 
      </tr>
    `;
  });

  if(document.getElementById("total")) document.getElementById("total").innerText = students.length;
  if(document.getElementById("pass")) document.getElementById("pass").innerText = students.filter(s=>s.total>=50).length;
  if(document.getElementById("fail")) document.getElementById("fail").innerText = students.filter(s=>s.total<50).length;

  drawChart();
}

let chart;
function drawChart(){
  let ctx = document.getElementById("chart");
  if(!ctx) return;

  if(chart) chart.destroy();

  chart = new Chart(ctx,{
    type:"pie",
    data:{
      labels:["ناجح","راسب"],
      datasets:[{
        data:[
          document.getElementById("pass").innerText,
          document.getElementById("fail").innerText
        ],
        backgroundColor: ['#1abc9c', '#ff4d4d']
      }]
    }
  });
}

// الوظيفة المحدثة لتحميل الملف باسم مخصص وتجنب المشاكل
function downloadPDF() {
    const originalTitle = document.title;
    // تخصيص اسم الملف عند الحفظ
    document.title = "سجل_درجات_الطلبة_" + new Date().toLocaleDateString();
    
    window.print();
    
    // إعادة العنوان الأصلي بعد ثانية واحدة
    setTimeout(() => {
        document.title = originalTitle;
    }, 1000);
}


async function shareData() {
    // 1. تجميع البيانات من المصفوفة بشكل نصي مرتب
    let message = "📊 *سجل درجات الطلبة*\n\n";
    students.forEach((s, index) => {
        message += `${index + 1}. الاسم: ${s.name}\n`;
        message += `   المجموع: ${s.total} | التقدير: ${s.g}\n`;
        message += "------------------\n";
    });

    // 2. التحقق مما إذا كان المتصفح يدعم خاصية المشاركة (تعمل في الهواتف)
    if (navigator.share) {
        try {
            await navigator.share({
                title: 'سجل الدرجات',
                text: message,
            });
        } catch (err) {
            console.log("تم إلغاء المشاركة");
        }
    } else {
        // إذا كان المتصفح لا يدعم المشاركة (مثل بعض متصفحات الكمبيوتر)
        alert("خاصية المشاركة متاحة فقط عبر متصفحات الهواتف.");
    }
}