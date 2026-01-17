const submitBtn = document.querySelector('.submit_btn');

// ტესტური მომხმარებლების მონაცემები (Mock Data)
const mockUsers = [
    { email: "test@test.ge", password: "123", name: "გიორგი", age: 25, city: "თბილისი" },
    { email: "admin@kinder.ge", password: "admin", name: "ნინო", age: 22, city: "ბათუმი" }
];

submitBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const emailInput = document.querySelector('input[type="email"]')?.value;
    const passInput = document.querySelector('input[type="password"]')?.value;

    // ვამოწმებთ დარეგისტრირებულ მომხმარებელს ლოკალურ საცავში (localStorage) - JSON.parse კი 
    // გარდაქმნის სტრინგს js ობიექტად
    const registeredUser = JSON.parse(localStorage.getItem('currentUser'));
    let userFound = mockUsers.find(u => u.email === emailInput && u.password === passInput);

    if (!userFound && registeredUser && registeredUser.email === emailInput && registeredUser.password === passInput) {
        userFound = registeredUser;
    }

    if (userFound) {
        localStorage.setItem('currentUser', JSON.stringify(userFound));
        window.location.href = 'main.html';
    } else {

        alert("მონაცემები არასწორია!");
    }
});