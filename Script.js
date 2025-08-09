function togglePassword() {
  const passwordInput = document.getElementById("password");
  if (passwordInput.type === "password") {
    passwordInput.type = "text";
  } else {
    passwordInput.type = "password";
  }
  function searchJobs() {
  const keyword = document.querySelector('input').value;
  alert(กำลังค้นหา,$keyword);
}

function register() {
  alert("ไปหน้าลงทะเบียน (ยังไม่เชื่อมระบบจริง)");
}


function sendReset(event) {
  event.preventDefault();
  const email = document.querySelector('input[type="email"]').value;
  if (email) {
    alert(`ลิงก์รีเซ็ตรหัสผ่านถูกส่งไปยัง ${email}`);
  } else {
    alert("กรุณากรอกอีเมล");
  }
}

document.querySelector('.search-btn').addEventListener('click', () => {
  alert('กำลังพัฒนาระบบค้นหา...');
});

}