function validateForm() {
    let name = document.getElementById('name');
    let group = document.getElementById('group');
    let phone = document.getElementById('phone');
    let idCard = document.getElementById('idCard');
    let faculty = document.getElementById('faculty');

  
    let valid = true;
  
    if (!/^[А-Яа-я]{1,}\s[А-Я]\.[А-Я]\.$/.test(name.value)) {
      name.style.borderColor = 'red';
      valid = false;
    } else {
      name.style.borderColor = '';
    }
    if (!/^[А-ЯІЇЄҐ]{2}-\d{2}$/.test(group.value)) {
      group.style.borderColor = 'red';
      valid = false;
    } else {
     group.style.borderColor = '';
    }
    if (!/^\d{3}-\d{3}-\d{2}-\d{2}$/.test(phone.value)) {
      phone.style.borderColor = 'red';
      valid = false;
    } else {
      phone.style.borderColor = '';
    }
  
    if (!/^\d{9}$/.test(idCard.value)) {
      idCard.style.borderColor = 'red';
      valid = false;
    } else {
      idCard.style.borderColor = '';
    }
  
    if (!/^[А-ЯІЇЄ]{4}$/.test(faculty.value)) {
      faculty.style.borderColor = 'red';
      valid = false;
    } else {
      faculty.style.borderColor = '';
    }
  
  
    if (valid) {
        document.getElementById("outputTable").style.display = "table";
        document.getElementById("outputName").innerText = name.value;
        document.getElementById("outputGroup").innerText = group.value;
        document.getElementById("outputPhone").innerText = phone.value;
        document.getElementById("outputIdCard").innerText = idCard.value;
        document.getElementById("outputFaculty").innerText = faculty.value;
      }
}