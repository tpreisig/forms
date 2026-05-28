const userArray = (key) => {
    const enteredData = localStorage.getItem(key);
    return enteredData ? JSON.parse(enteredData) : [];
}
const userForm = document.querySelector('.form');
userForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const enteredPassword = userForm.querySelector('input[type="password"]').value.trim();
    const userData = userArray('userInput');
    userData.push({ time: Date.now(), password: enteredPassword });
    localStorage.setItem('userInput', JSON.stringify(userData));
    userForm.reset();
})
