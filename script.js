// --- LOCALSTORAGE DATA LOGIC ---
// Teacher Portal-la irundhu save aagura data-vai edukirom
const storedStudents = JSON.parse(localStorage.getItem("attendance_students"));

// INTERNET LINKS/PHOTOS NEEKKAPATTATHU - SUTHTHAMANA PLACEHOLDERS MATTUM
const defaultStudents = [
    { 
        regNo: "12345", 
        name: "Mock Student 1", 
        dob: "2002-05-15", 
        phone: "9876543210", 
        avatar: "img1", // Entha online photo-um illai, plain text placeholder
        historyPresent: 0, 
        historyTotal: 0, 
        attendance: ["P", "P", "P", "P", "P"] 
    }, 
    { 
        regNo: "67890", 
        name: "Mock Student 2", 
        dob: "2001-10-20", 
        phone: "9876543211", 
        avatar: "img2", // Plain text placeholder
        historyPresent: 0, 
        historyTotal: 0, 
        attendance: ["P", "P", "P", "P", "P"] 
    }
];

// Live data irundha athai edukkum, illana default list-ai edukkum
const studentDatabase = storedStudents || defaultStudents;

const departmentPasswords = {
    "MCA": "mca123",
    "MBA": "mba123",
    "MSC": "msc123"
};

// 1. Student Login Logic
document.getElementById('studentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // User type panra data-vai edukirom (case-insensitive check-kaga lowercase maathuroom)
    const inputRegNo = document.getElementById('regNo').value.trim().toLowerCase();
    const inputDob = document.getElementById('dob').value;

    // Database-la matching records irukaa-nu check panrom
    const student = studentDatabase.find(s => s.regNo.toLowerCase() === inputRegNo && s.dob === inputDob);

    if (student) {
        alert(`Welcome ${student.name || 'Student'}! Login Successful.`);
        // முக்கியம்: இங்கதான் student ரோல்-ஐ செட் பண்ணுறோம்
        localStorage.setItem("userRole", "student");
        localStorage.setItem("loggedInStudentRegNo", student.regNo); // Specific profile load panna use aagum
        
        // Student login aanalum teacher_dashboard.html-ku thaan pogum!
        window.location.href = "teacher_dashboard.html";
    } else {
        alert("Error: Register Number அல்லது Date of Birth தவறு!");
    }
});

// 2. Teacher Login Logic
document.getElementById('teacherForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const selectedDept = document.getElementById('deptSelect').value;
    const inputPassword = document.getElementById('teacherPassword').value;

    if (!selectedDept) {
        alert("தயவுசெய்து Department-ஐ தேர்வு செய்யவும்!");
        return;
    }

    if (departmentPasswords[selectedDept] === inputPassword) {
        alert(`Teacher Login Successful for ${selectedDept}!`);
        // முக்கியம்: இங்கதான் teacher ரோல்-ஐ செட் பண்ணுறோம்
        localStorage.setItem("userRole", "teacher");
        window.location.href = "teacher_dashboard.html";
    } else {
        alert(`Error: ${selectedDept} department பாஸ்வேர்ட் தவறு!`);
    }
});