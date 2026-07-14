// --- 1. LOCALSTORAGE INITIALIZATION ---
// INTERNET LINKS/PHOTOS ENTHA IDATHILUM ILLAI - PLAIN TEXT PLACEHOLDERS ONLY
const defaultStudents = [
    { id: 1, regNo: "24B8A001", name: "Aarav Sharma", phone: "9876543210", dob: "2010-01-01", avatar: "img1", historyPresent: 23, historyTotal: 25, attendance: ["P", "P", "P", "P", "P"] },
    { id: 2, regNo: "24B8A002", name: "Diya Patel", phone: "9876543211", dob: "2010-02-05", avatar: "img2", historyPresent: 25, historyTotal: 25, attendance: ["P", "P", "P", "P", "P"] },
    { id: 3, regNo: "24B8A003", name: "Rohan Verma", phone: "9876543212", dob: "2010-03-12", avatar: "img3", historyPresent: 21, historyTotal: 25, attendance: ["P", "P", "P", "P", "P"] },
    { id: 4, regNo: "24B8A004", name: "Ananya Singh", phone: "9876543213", dob: "2010-04-20", avatar: "img4", historyPresent: 24, historyTotal: 25, attendance: ["P", "P", "P", "P", "P"] },
    { id: 5, regNo: "24B8A005", name: "Kabir Gupta", phone: "9876543214", dob: "2010-05-15", avatar: "img5", historyPresent: 20, historyTotal: 25, attendance: ["P", "P", "P", "P", "P"] }
];

let students = JSON.parse(localStorage.getItem("attendance_students")) || defaultStudents;

let attendanceHistoryDB = JSON.parse(localStorage.getItem("attendance_history")) || {
    "2026-06-24": [
        { regNo: "24B8A001", attendance: ["P", "P", "A", "P", "P"] },
        { regNo: "24B8A002", attendance: ["P", "P", "P", "P", "P"] },
        { regNo: "24B8A003", attendance: ["A", "A", "P", "P", "P"] },
        { regNo: "24B8A004", attendance: ["P", "P", "P", "P", "P"] },
        { regNo: "24B8A005", attendance: ["P", "A", "P", "A", "P"] }
    ]
};

let selectedViewDate = "Today"; 

function saveStudentsToLocalStorage() {
    localStorage.setItem("attendance_students", JSON.stringify(students));
}

// --- MODAL CONTROLS ---
function openDetailsModal() { 
    document.getElementById('detailsModal').classList.remove('hidden'); 
    document.getElementById('studentSearchInput').value = ""; 
    renderDetailsTable(students); 
}
function closeDetailsModal() { document.getElementById('detailsModal').classList.add('hidden'); }

function openAddStudentModal() { 
    if (localStorage.getItem("userRole") === "student") return; // Safety check
    document.getElementById('addStudentModal').classList.remove('hidden'); 
    renderModalStudentList(); 
}
function closeAddStudentModal() { document.getElementById('addStudentModal').classList.add('hidden'); }
function openHistoryModal() { 
    if (localStorage.getItem("userRole") === "student") return; // Safety check
    document.getElementById('historyModal').classList.remove('hidden'); 
}
function closeHistoryModal() { document.getElementById('historyModal').classList.add('hidden'); }

// --- SEARCH FUNCTION ---
function filterStudentsInDetails() {
    const query = document.getElementById('studentSearchInput').value.toLowerCase().trim();
    const filtered = students.filter(s => 
        s.name.toLowerCase().includes(query) || s.regNo.toLowerCase().includes(query)
    );
    renderDetailsTable(filtered);
}

function renderDetailsTable(dataArray) {
    const dBody = document.getElementById('detailsTableBody');
    if (!dBody) return; dBody.innerHTML = "";
    
    if (dataArray.length === 0) {
        dBody.innerHTML = `<tr><td colspan="4" class="p-4 text-center text-slate-400 italic">மாணவர்கள் யாரும் கண்டறியப்படவில்லை!</td></tr>`;
        return;
    }

    dataArray.forEach((student, index) => {
        let tr = document.createElement('tr');
        tr.className = "hover:bg-slate-50 transition-colors";
        tr.innerHTML = `
            <td class="p-3 text-center text-slate-400">${index + 1}</td>
            <td class="p-3 font-bold text-slate-700">${student.regNo}</td>
            <td class="p-3 font-semibold text-slate-800">${student.name}</td>
            <td class="p-3 text-center">
                <button type="button" onclick="closeDetailsModal(); openProfileProfileByReg('${student.regNo}')" class="bg-indigo-50 text-indigo-600 border border-indigo-200 hover:bg-indigo-600 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all">
                    View Profile
                </button>
            </td>
        `;
        dBody.appendChild(tr);
    });
}

function openProfileProfileByReg(regNo) {
    const idx = students.findIndex(s => s.regNo === regNo);
    if(idx !== -1) openProfileModal(idx);
}

function openProfileModal(index) {
    document.getElementById('profileModal').classList.remove('hidden');
    const student = students[index];
    
    // Net photo-vuku badulaa, student name-oda short text characters code
    const shortName = student.name.substring(0, 2).toUpperCase();
    document.getElementById('profPhoto').innerHTML = `<span>${shortName}</span>`;
    
    document.getElementById('profName').innerText = student.name;
    document.getElementById('profReg').innerText = student.regNo;
    document.getElementById('profPhone').innerText = student.phone;
    document.getElementById('profDob').innerText = student.dob || "---";

    const todayPresentHours = student.attendance.filter(status => status === 'P').length;
    const todayDayCount = todayPresentHours === 5 ? 1 : 0;
    const finalPresentDays = student.historyPresent + todayDayCount;
    const finalTotalDays = student.historyTotal + 1;
    const percentage = ((finalPresentDays / finalTotalDays) * 100).toFixed(1);

    document.getElementById('profDays').innerText = `${finalPresentDays} Day / ${finalTotalDays} Day`;
    const pBadge = document.getElementById('profPercentage');
    pBadge.innerText = `${percentage}%`;
    pBadge.className = `px-2 py-0.5 rounded-md font-bold ${percentage >= 75 ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`;

    const smsBox = document.getElementById('smsBox');
    if(smsBox) {
        // Maanavar login panni paathaal Send SMS poga koodathu
        if (localStorage.getItem("userRole") === "student") {
            smsBox.innerHTML = student.attendance.includes('A') ? 
                `<p class="text-[11px] text-red-600 text-center font-medium bg-red-50 p-2 rounded-xl border border-red-100">You have been marked ABSENT today.</p>` :
                `<p class="text-[11px] text-green-600 text-center font-medium bg-green-50 p-2 rounded-xl border border-green-100">You are Present today.</p>`;
        } else {
            if (student.attendance.includes('A')) {
                smsBox.innerHTML = `<button type="button" onclick="sendSMS(${index})" class="w-full bg-red-500 text-white text-xs font-bold py-2 rounded-xl animate-pulse"><i class="fa-solid fa-paper-plane"></i> Send Absent SMS</button>`;
            } else {
                smsBox.innerHTML = `<p class="text-[11px] text-green-600 text-center font-medium bg-green-50 p-2 rounded-xl border border-green-100">Student is Present today.</p>`;
            }
        }
    }
}
function closeProfileModal() { document.getElementById('profileModal').classList.add('hidden'); }

// --- TABLE RENDERING ---
function renderTable() {
    const tbody = document.getElementById('attendanceTableBody');
    if (!tbody) return; tbody.innerHTML = "";
    document.getElementById('totalStudentsCount').innerText = students.length;

    const isStudent = localStorage.getItem("userRole") === "student";

    students.forEach((student, index) => {
        let tr = document.createElement('tr');
        tr.className = "hover:bg-slate-50/80 transition-colors";
        let htmlContent = `
            <td class="p-4 text-center text-xs text-slate-400">${index + 1}</td>
            <td class="p-4 text-xs font-bold text-blue-600">${student.regNo}</td>
            <td class="p-4 text-xs font-semibold text-slate-800">${student.name}</td>
        `;
        student.attendance.forEach((status, pIndex) => {
            const btnClass = status === 'P' ? 'bg-green-50 text-green-600 border border-green-200' : 'bg-red-50 text-red-600 border border-red-200';
            
            // Student login panna toggling disabled aagidum
            const disabledAttr = (selectedViewDate !== "Today" || isStudent) ? "disabled opacity-80 cursor-not-allowed" : "";
            
            htmlContent += `
                <td class="p-3 text-center">
                    <button type="button" ${disabledAttr} onclick="toggleAttendance(${index}, ${pIndex})" class="w-10 py-1.5 rounded-lg text-xs font-bold shadow-sm ${btnClass}">
                        ${status}
                    </button>
                </td>
            `;
        });
        tr.innerHTML = htmlContent;
        tbody.appendChild(tr);
    });
    calculateMetrics();
}

function toggleAttendance(studentIndex, periodIndex) {
    if (selectedViewDate !== "Today" || localStorage.getItem("userRole") === "student") return;
    const currentStatus = students[studentIndex].attendance[periodIndex];
    const newStatus = currentStatus === 'P' ? 'A' : 'P';
    students[studentIndex].attendance[periodIndex] = newStatus;
    
    saveStudentsToLocalStorage(); 
    renderTable(); 

    if (newStatus === 'A') {
        setTimeout(() => {
            if (confirm(`Alert: ${students[studentIndex].name} Absent! பெற்றோருக்கு SMS அனுப்பவா?`)) {
                sendSMS(studentIndex);
            }
        }, 100);
    }
}

function sendSMS(index) {
    alert(`💬 Text Message Sent! \nTo: ${students[index].phone}\nWard ${students[index].name} was ABSENT.`);
}

// --- SAVE & LOAD HISTORY ---
function saveAttendance() {
    if (localStorage.getItem("userRole") === "student") return;
    const selectedDate = document.getElementById('attendanceDatePicker').value;
    if (!selectedDate) {
        alert("தயவுசெய்து ஒரு செல்லuபடியாகும் தேதியை தேர்வு செய்யவும்!");
        return;
    }
    
    attendanceHistoryDB[selectedDate] = students.map(s => ({
        regNo: s.regNo,
        attendance: [...s.attendance]
    }));

    localStorage.setItem("attendance_history", JSON.stringify(attendanceHistoryDB));
    alert(`🚀 Attendance Roster for Date [${selectedDate}] Saved Successfully into Records!`);
}

function loadHistoryAttendance() {
    if (localStorage.getItem("userRole") === "student") return;
    const dateVal = document.getElementById('historyDateInput').value;
    if (!dateVal) { alert("தயவுசெய்து ஒரு தேதியை தேர்ந்தெடுக்கவும்!"); return; }

    const records = attendanceHistoryDB[dateVal];
    if (!records) {
        alert(`வருந்தவும்! [${dateVal}] தேதிக்கக்கான அட்டெண்டன்ஸ் பதிவுகள் எதுவும் இல்லை!`);
        return;
    }

    selectedViewDate = dateVal;
    document.getElementById('currentViewBadge').innerText = `(${dateVal})`;
    document.getElementById('currentViewBadge').className = "text-xs bg-teal-100 text-teal-700 font-semibold px-2 py-0.5 rounded-full";

    students.forEach(student => {
        const found = records.find(r => r.regNo === student.regNo);
        if (found) {
            student.attendance = [...found.attendance];
        }
    });

    renderTable();
    closeHistoryModal();
}

function resetToToday() {
    if (localStorage.getItem("userRole") === "student") return;
    selectedViewDate = "Today";
    document.getElementById('currentViewBadge').innerText = "(Today)";
    document.getElementById('currentViewBadge').className = "text-xs bg-blue-100 text-blue-700 font-semibold px-2 py-0.5 rounded-full";
    
    students.forEach(s => s.attendance = ["P", "P", "P", "P", "P"]);
    saveStudentsToLocalStorage();
    renderTable();
    closeHistoryModal();
}

// --- MANAGE STUDENTS SCREEN ---
function renderModalStudentList() {
    const modalList = document.getElementById('modalStudentList');
    if (!modalList) return; modalList.innerHTML = "";
    
    const isStudent = localStorage.getItem("userRole") === "student";

    students.forEach((student, index) => {
        let div = document.createElement('div');
        div.className = "flex items-center justify-between p-3 text-xs border-b border-slate-100";
        
        let deleteBtn = isStudent ? '' : `<button type="button" onclick="students.splice(${index}, 1); saveStudentsToLocalStorage(); renderTable(); renderModalStudentList();" class="text-red-500 hover:text-red-700"><i class="fa-solid fa-trash-can"></i> Delete</button>`;
        
        div.innerHTML = `<div><span class="font-bold text-slate-700">${student.regNo}</span> <span class="text-slate-500">${student.name}</span></div>
            ${deleteBtn}`;
        modalList.appendChild(div);
    });
}

function calculateMetrics() {
    let hourlyPresent = [0, 0, 0, 0, 0], hourlyAbsent = [0, 0, 0, 0, 0];
    students.forEach(student => {
        student.attendance.forEach((status, hourIdx) => {
            if (status === 'P') hourlyPresent[hourIdx]++; else hourlyAbsent[hourIdx]++;
        });
    });
    for (let i = 0; i < 5; i++) {
        let pEl = document.getElementById(`pTotal${i+1}`);
        let aEl = document.getElementById(`aTotal${i+1}`);
        if(pEl) pEl.innerText = hourlyPresent[i];
        if(aEl) aEl.innerText = hourlyAbsent[i];
    }
}

// --- LOGOUT LOGIC ---
function logout() {
    localStorage.removeItem("userRole");
    localStorage.removeItem("loggedInStudentRegNo");
    window.location.href = "index.html";
}

// --- DOM CONTENT LOADED ---
document.addEventListener("DOMContentLoaded", function() {
    renderTable();
    
    const todayStr = new Date().toISOString().split('T')[0];
    const datePicker = document.getElementById('attendanceDatePicker');
    if (datePicker) {
        datePicker.value = todayStr;
    }

// FORM SUBMIT LOGIC (PHOTO UPLOAD LOGIC INCLUDED)
    const addForm = document.getElementById('addStudentForm');
    if(addForm) {
        addForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const regNoValue = document.getElementById('newRegNo').value.trim();
            const nameValue = document.getElementById('newStudentName').value.trim();
            const phoneValue = document.getElementById('newPhone').value.trim();
            const dobValue = document.getElementById('newDob').value;
            const photoInput = document.getElementById('newStudentPhoto');

            const proceedAndPush = (photoData) => {
                students.push({
                    id: Date.now(), 
                    regNo: regNoValue, 
                    name: nameValue, 
                    phone: phoneValue, 
                    dob: dobValue, 
                    avatar: photoData || "no_image", // Photo select pannala na "no_image" fallback vizhum
                    historyPresent: 0, 
                    historyTotal: 0,
                    attendance: ["P", "P", "P", "P", "P"]
                });
                
                saveStudentsToLocalStorage();
                renderTable(); 
                renderModalStudentList(); 
                closeAddStudentModal();
                addForm.reset();
                alert("✨ New Student with Profile Photo Added successfully!");
            };

            // Image-ai local memory data URL-aa maathugirom
            if (photoInput && photoInput.files && photoInput.files[0]) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    proceedAndPush(event.target.result); // Base64 picture format
                };
                reader.readAsDataURL(photoInput.files[0]);
            } else {
                proceedAndPush(null); // Photo illamal add seithal
            }
        });
    }
    // ROLE BASED LOCK LOGIC FOR STUDENT VIEW ONLY
    if (localStorage.getItem("userRole") === "student") {
        applyStudentRestrictions();
    }
});

function applyStudentRestrictions() {
    // 1. Sidebar Portal details mathi kaaturoom
    const subTitle = document.getElementById('portalSubTitle');
    if (subTitle) subTitle.innerText = "Student Portal";

    // 2. Specific logged-in student name header-la display panna
    const currentStudentReg = localStorage.getItem("loggedInStudentRegNo");
    const activeStudent = students.find(s => s.regNo.toLowerCase() === (currentStudentReg || "").toLowerCase());
    if (activeStudent) {
        const nameDisplay = document.getElementById('teacherNameDisplay');
        const avatarBadge = document.getElementById('userAvatarBadge');
        if (nameDisplay) nameDisplay.innerText = activeStudent.name;
        if (avatarBadge) avatarBadge.innerText = activeStudent.name.substring(0, 2).toUpperCase();
    }

    // 3. Teacher-ku uriya buttons-ai suththamah hide/lock panrom
    const manageBtn = document.getElementById('manageStudentsBtn');
    const historyBtn = document.getElementById('viewHistoryBtn');
    const saveBtn = document.getElementById('saveAttendanceBtn');
    const datePicker = document.getElementById('attendanceDatePicker');

    if (manageBtn) manageBtn.style.display = "none";
    if (historyBtn) historyBtn.style.display = "none";
    if (saveBtn) saveBtn.style.display = "none";
    if (datePicker) datePicker.disabled = true;
}