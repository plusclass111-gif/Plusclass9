let teachers=[]; // قائمة المعلمين فارغة عند البداية
let bookings=[]; // الحجوزات

const teacherSelect=document.getElementById("teacher");

// تحديث قائمة المعلمات في الحجز
function updateTeacherSelect(){
    teacherSelect.innerHTML="";
    teachers.forEach(name=>{
        let option=document.createElement("option");
        option.textContent=name;
        teacherSelect.appendChild(option);
    });
}

// عرض القسم المطلوب
function showSection(id){
    document.querySelectorAll(".section").forEach(sec=>sec.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    updateSchedule();
    renderBookings();
    renderTeachersSimple();
    renderPeriodSettings();
}

// تحديث الحصص اليومية
function updateSchedule(){
    const box=document.getElementById("dailySchedule");
    if(!box)return;
    box.innerHTML="";
    for(let i=1;i<=8;i++){
        const div=document.createElement("div");
        const booked=bookings.find(b=>b.period==i);
        if(booked){div.className="booked"; div.textContent=`الحصة ${i} 🔴 محجوز`;}
        else{div.className="available"; div.textContent=`الحصة ${i} 🟢 متاح`;}
        box.appendChild(div);
    }
}

// حفظ الحجز
document.getElementById("bookingForm").addEventListener("submit", e=>{
    e.preventDefault();
    const newBooking={
        teacher: teacherSelect.value,
        subject: document.getElementById("subject").value,
        date: document.getElementById("date").value,
        period: document.getElementById("period").value,
        resource: document.getElementById("resource").value
    };
    bookings.push(newBooking);
    alert("✅ تم تنفيذ الحجز بنجاح");
    updateSchedule();
    renderBookings();
    renderPeriodSettings();
});

// عرض جدول الحجوزات
function renderBookings(){
    const container=document.getElementById("bookingsList");
    if(!container) return;
    container.innerHTML="";
    if(bookings.length===0){container.innerHTML="<p>لا توجد حجوزات بعد</p>"; return;}
    bookings.forEach((b,i)=>{
        const div=document.createElement("div");
        div.className="card";
        div.innerHTML=`📅 ${b.date} | 👩‍🏫 ${b.teacher} | المادة: ${b.subject} | الحصة: ${b.period} | المصدر: ${b.resource} 
        <button onclick="deleteBooking(${i})">❌ حذف</button>`;
        container.appendChild(div);
    });
}

// حذف حجز
function deleteBooking(i){
    if(confirm("هل تريد حذف هذا الحجز؟")){
        bookings.splice(i,1);
        updateSchedule();
        renderBookings();
        renderPeriodSettings();
    }
}

// إضافة/حذف معلم/ة
function handleTeacherAction(){
    const action=document.getElementById("teacherAction").value;
    const name=document.getElementById("teacherName").value.trim();
    if(name===""){alert("الرجاء إدخال الاسم"); return;}
    if(action==="add"){
        if(confirm(`هل تريد إضافة المعلم/ة "${name}"؟`)){
            teachers.push(name);
            alert("تمت الإضافة بنجاح");
            renderTeachersSimple();
            updateTeacherSelect();
            document.getElementById("teacherName").value="";
        }
    } else {
        if(!teachers.includes(name)){alert("الاسم غير موجود"); return;}
        if(confirm(`هل تريد حذف المعلم/ة "${name}"؟`)){
            teachers.splice(teachers.indexOf(name),1);
            alert("تم الحذف بنجاح");
            renderTeachersSimple();
            updateTeacherSelect();
            document.getElementById("teacherName").value="";
        }
    }
}

// عرض المعلمات في الإعدادات
function renderTeachersSimple(){
    const list=document.getElementById("teachersListSimple");
    list.innerHTML="";
    teachers.forEach(t=>{
        const p=document.createElement("p");
        p.textContent=t;
        list.appendChild(p);
    });
}

// تعديل الحصص
function renderPeriodSettings(){
    const container=document.getElementById("periodSettings");
    container.innerHTML="";
    let table=document.createElement("table");
    let thead=document.createElement("thead");
    thead.innerHTML="<tr><th>الحصة</th><th>التوقيت الجديد</th></tr>";
    table.appendChild(thead);
    let tbody=document.createElement("tbody");
    for(let i=1;i<=8;i++){
        let b=bookings.find(x=>x.period==i);
        let tr=document.createElement("tr");
        tr.innerHTML=`<td>${i}</td><td contenteditable="true">${b?b.period:"-"}</td>`;
        tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    container.appendChild(table);
}

// تهيئة عند تحميل الصفحة
updateSchedule();
renderBookings();
renderTeachersSimple();
renderPeriodSettings();