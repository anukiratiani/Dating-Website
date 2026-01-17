const profileForm = document.getElementById('profile_form');
profileForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;
    

    const photoInput = document.getElementById('photo_input');
    if (!photoInput.files || photoInput.files.length === 0) {
        document.getElementById('photo_error').innerText = 'გთხოვთ აირჩიოთ ფოტო';
        isValid = false;
    } else {
        document.getElementById('photo_error').innerText = '';
    }


    const username = document.getElementById('username_input').value.trim();
    if (!username) {
        document.getElementById('username_error').innerText = 'გთხოვთ შეიყვანოთ სახელი';
        isValid = false;
    } else {
        document.getElementById('username_error').innerText = '';
    }

    const age = document.getElementById('age_input').value;
    if (!age) {
        document.getElementById('age_error').innerText = 'გთხოვთ აირჩიოთ ასაკი';
        isValid = false;
    } else {
        document.getElementById('age_error').innerText = '';
    }

    const gender = document.getElementById('gender_input').value;
    if (!gender) {
        document.getElementById('gender_error').innerText = 'გთხოვთ აირჩიოთ სქესი';
        isValid = false;
    } else {
        document.getElementById('gender_error').innerText = '';
    }

    const profession = document.getElementById('profession_input').value.trim();
    if (!profession) {
        document.getElementById('profession_error').innerText = 'გთხოვთ შეიყვანოთ პროფესია';
        isValid = false;
    } else {
        document.getElementById('profession_error').innerText = '';
    }

    const hobby = document.getElementById('hobby_input').value.trim();
    if (!hobby) {
        document.getElementById('hobby_error').innerText = 'გთხოვთ შეიყვანოთ ჰობი';
        isValid = false;
    } else {
        document.getElementById('hobby_error').innerText = '';
    }

    const city = document.getElementById('city_input').value;
    if (!city) {
        document.getElementById('city_error').innerText = 'გთხოვთ აირჩიოთ ქალაქი';
        isValid = false;
    } else {
        document.getElementById('city_error').innerText = '';
    }

    if (!isValid) {
        return;
    }

    // მონაცემების შეგროვება
    const userData = {
        name: username,
        age: age,
        gender: gender,
        job: profession,
        hobby: hobby,
        city: city
    };

    // არსებული მონაცემების (მეილი,პაროლი) წამოღება და ახალი მონაცემების დამატება
    const existingData = JSON.parse(localStorage.getItem('currentUser')) || {};
    const finalData = { ...existingData, ...userData };
    
    localStorage.setItem('currentUser', JSON.stringify(finalData));

    alert('პროფილი წარმატებით შეიქმნა!');
    window.location.href = 'main.html';
});