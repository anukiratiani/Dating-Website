const submitBtn = document.querySelector('.submit_btn');
submitBtn.addEventListener('click', (e) => {
    e.preventDefault(); 

    const email = document.querySelector('input[type="email"]')?.value;
    const password = document.querySelector('input[type="password"]')?.value;
    // ვამოწმებთ რომ ორივე ველი შევსებულია
    if (email && password) {
        // ვქმნით მომხმარებლის ობიექტს
        const newUser = {
            email: email,
            password: password,
            setupComplete: false 
        };

        localStorage.setItem('currentUser', JSON.stringify(newUser));
        
        // გადავდივართ პროფილის შევსებაზე
        window.location.href = 'profilesetup.html';
    } else {
        alert("გთხოვთ შეავსოთ ველები");
    }
});