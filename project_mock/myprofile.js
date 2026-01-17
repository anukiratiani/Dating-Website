document.addEventListener("DOMContentLoaded", () => {

    // ასაკების დინამიური ჩამატება (18–60)
    const ageSelect = document.getElementById('edit_age');
    for (let i = 18; i <= 60; i++) {
        const option = document.createElement('option');
        option.value = i;
        option.textContent = i;
        ageSelect.appendChild(option);
    }

    // მომხმარებლის მონაცემების წამოღება
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    // თუ მომხმარებელი არ არის შესული, გადავიყვანოთ login-ზე
    if (!currentUser || !currentUser.email) {
        alert('გთხოვთ, ჯერ შეხვიდეთ სისტემაში');
        window.location.href = 'login.html';
        return;
    }

    // მონაცემების გამოჩენა გვერდზე
    if (currentUser) {
        // სახელის გამოჩენა სათაურში
        if (currentUser.name) {
            document.getElementById('display_name').innerText = currentUser.name;
        }

        // ფორმის ველების შევსება
        document.getElementById('edit_name').value = currentUser.name || "";
        document.getElementById('edit_age').value = currentUser.age || "";
        document.getElementById('edit_gender').value = currentUser.gender || "male";
        document.getElementById('edit_city').value = currentUser.city || "tbilisi";
        document.getElementById('edit_job').value = currentUser.job || "";
        document.getElementById('edit_hobby').value = currentUser.hobby || "";
    }

    // "მონაცემების განახლება" ღილაკი
    const saveBtn = document.querySelector('.btn_save_changes');
    saveBtn.addEventListener('click', () => {
        // ახალი მონაცემების წამოღება ფორმიდან
        const updatedUser = {
            ...currentUser, // ძველი მონაცემები (მეილი, პაროლი)
            name: document.getElementById('edit_name').value.trim(),
            age: document.getElementById('edit_age').value,
            gender: document.getElementById('edit_gender').value,
            city: document.getElementById('edit_city').value,
            job: document.getElementById('edit_job').value.trim(),
            hobby: document.getElementById('edit_hobby').value.trim()
        };

        // ვალიდაცია
        if (!updatedUser.name || !updatedUser.age || !updatedUser.job || !updatedUser.hobby) {
            alert('გთხოვთ შეავსოთ ყველა აუცილებელი ველი!');
            return;
        }

        // შენახვა localStorage-ში
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        
        alert("მონაცემები წარმატებით განახლდა!");
        
        // გვერდის თავიდან ჩატვირთვა განახლებული მონაცემების საჩვენებლად
        location.reload();
    });

    // "ანგარიშის წაშლა" ღილაკი
    const deleteBtn = document.querySelector('.btn_delete_profile');
    deleteBtn.addEventListener('click', () => {
        // დასტურის მოთხოვნა
        const confirmed = confirm('დარწმუნებული ხართ, რომ გსურთ ანგარიშის წაშლა? ეს მოქმედება შეუქცევადია!');
        
        if (confirmed) {
            // მომხმარებლის მონაცემების წაშლა localStorage-დან
            localStorage.removeItem('currentUser');
            
            alert('ანგარიში წარმატებით წაიშალა');
            
            // გადასვლა login გვერდზე
            window.location.href = 'login.html';
        }
    });
});