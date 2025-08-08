function updateHeaderColor() {
    const width = window.innerWidth;
    const header = document.getElementById('header');
    if (width < 600) {
        header.style.backgroundColor = 'lightblue';
    } else if (width < 1200) {
        header.style.backgroundColor = 'lightgreen';
    } else {
        header.style.backgroundColor = 'lightcoral';
    }

    window.addEventListener('resize', updateHeaderColor);
    window.addEventListener('load', updateHeaderColor);
}