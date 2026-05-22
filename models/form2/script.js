
const userForm = document.getElementById('contact');
const deleteLastEntry = document.getElementById("delete-user");
const deleteByEmailBtn = document.getElementById("delete-specific-user");


const getUserArray = (key) => {
    const userArray = localStorage.getItem(key);
    return userArray ? JSON.parse(userArray) : [];
}

const deleteLastSaved = () => {
    if (users.length === 0) {
        alert("No saved entries to delete");
        return;
    } else {
        users.pop();
        localStorage.setItem('user', JSON.stringify(users));
        setTimeout(() => alert("Last entry successfully deleted"), 2000);
    }
}

const deleteByEmail = () => {
    const emailToDelete = prompt("Enter the email of the entry you want to delete:");
    if (emailToDelete) {
        const index = users.findIndex(user => user.email === emailToDelete);
        if (index !== -1) {
            users.splice(index, 1);
            localStorage.setItem('user', JSON.stringify(users));
            setTimeout(() => alert(`Entry with email ${emailToDelete} successfully deleted`), 2000);
        } else {
            alert(`No entry found with email: ${emailToDelete}`);
        }
    } else {
        alert("Email input cannot be empty");
    }
}

const users = getUserArray('user');

userForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const username = document.querySelector('input[type="text"]').value.trim()
    const email = document.querySelector('input[type="email"]').value.trim();
    const password = document.querySelector('input[type="password"]').value.trim();
    users.push({ username: username, email: email, password: password });
    localStorage.setItem('user', JSON.stringify(users));
    setTimeout(() => alert("Entry successfully saved"), 1000);
    userForm.reset();
});

deleteLastEntry.addEventListener('click', () => {
    deleteLastSaved();
    console.log(users);
});

deleteByEmailBtn.addEventListener('click', () => {
    deleteByEmail();
    console.log(users);
});



