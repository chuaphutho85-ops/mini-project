// Lấy phần tử textarea
const promptInput = document.getElementById("prompt-input");

// Lấy phần tử hiển thị số ký tự
const charCount = document.getElementById("char-count");

// Lắng nghe sự kiện input
promptInput.addEventListener("input", function () {

    // Lấy nội dung hiện tại
    const text = promptInput.value;

    // Đếm số ký tự
    const length = text.length;

    // Hiển thị số ký tự
    charCount.textContent = length;

    // Nếu vượt quá 200 ký tự -> đổi màu đỏ
    if (length > 200) {
        charCount.style.color = "#ef4444";
    } else {
        charCount.style.color = "#10b981";
    }
});