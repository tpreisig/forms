const userArray = (key) => {
    const enteredData = localStorage.getItem(key);
    return enteredData ? JSON.parse(enteredData) : [];
}