// Lấy nút chuyển theme
const themeBtn = document.getElementById("theme-btn");

// Lắng nghe sự kiện click
themeBtn.addEventListener("click", function () {

    // Toggle dark-theme cho body
    document.body.classList.toggle("dark-theme");

    // Kiểm tra có dark-theme hay không
    const isDarkMode =
        document.body.classList.contains("dark-theme");

    // Nếu Dark Mode
    if (isDarkMode) {

        // Xóa light-theme
        document.body.classList.remove("light-theme");

        // Đổi text button
        themeBtn.textContent = "☀️ Light Mode";

    } else {

        // Thêm lại light-theme
        document.body.classList.add("light-theme");

        // Đổi text button
        themeBtn.textContent = "🌙 Dark Mode";
    }

});