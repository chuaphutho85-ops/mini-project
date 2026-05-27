// ===============================
// LẤY PHẦN TỬ HTML
// ===============================

const rawTagsInput =
    document.getElementById("raw-tags");

const processBtn =
    document.getElementById("process-tags-btn");

const tagsContainer =
    document.getElementById("tags-container");


// ===============================
// HÀM RANDOM MÀU
// ===============================

function getRandomColor() {

    const colors = [
        "#3b82f6",
        "#8b5cf6",
        "#06b6d4",
        "#10b981",
        "#f59e0b",
        "#ef4444",
        "#ec4899"
    ];

    const randomIndex =
        Math.floor(Math.random() * colors.length);

    return colors[randomIndex];
}


// ===============================
// HÀM DELAY BẤT ĐỒNG BỘ
// ===============================

function delay(ms) {

    return new Promise(function(resolve) {

        setTimeout(resolve, ms);

    });
}


// ===============================
// SỰ KIỆN CLICK BUTTON
// ===============================

processBtn.addEventListener("click", async function() {

    // Disable button
    processBtn.disabled = true;

    // Đổi text button
    processBtn.textContent =
        "⏳ Loading...";

    // Chờ 1 giây
    await delay(1000);

    // Xóa dữ liệu cũ
    tagsContainer.innerHTML = "";

    // Lấy dữ liệu từ input
    const rawText =
        rawTagsInput.value;

    // split() -> chuyển thành Array
    const tagsArray =
        rawText.split(",");

    // Kiểm tra Array
    console.log(tagsArray);

    // Duyệt mảng
    tagsArray.forEach(function(tag) {

        // Xóa khoảng trắng dư
        const cleanTag =
            tag.trim();

        // Bỏ qua dữ liệu rỗng
        if (cleanTag === "") {
            return;
        }

        // Tạo span
        const span =
            document.createElement("span");

        // Thêm class
        span.classList.add("tag-item");

        // Nội dung text
        span.textContent =
            cleanTag;

        // Random màu nền
        span.style.backgroundColor =
            getRandomColor();

        // Thêm vào container
        tagsContainer.appendChild(span);

    });

    // Enable button lại
    processBtn.disabled = false;

    // Reset text button
    processBtn.textContent =
        "🚀 Phân Tích Thẻ Tag";

});