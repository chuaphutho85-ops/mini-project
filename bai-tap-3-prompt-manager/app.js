// Mảng Prompt ban đầu
const myPrompts = [
    "Prompt viết Email",
    "Prompt sửa code"
];

// Lấy phần tử HTML
const promptInput =
    document.getElementById("prompt-input");

const addBtn =
    document.getElementById("add-btn");

const promptList =
    document.getElementById("prompt-list");

// Hàm render danh sách
function renderList() {

    // Xóa danh sách cũ
    promptList.innerHTML = "";

    // Duyệt qua mảng
    myPrompts.forEach(function(prompt) {

        // Tạo thẻ li
        const li =
            document.createElement("li");

        // Gán nội dung
        li.textContent = prompt;

        // Đưa vào ul
        promptList.appendChild(li);
    });
}

// Render lần đầu
renderList();

// Sự kiện click nút thêm
addBtn.addEventListener("click", function() {

    // Lấy giá trị input
    const newPrompt =
        promptInput.value.trim();

    // Kiểm tra rỗng
    if (newPrompt === "") {
        return;
    }

    // Thêm vào mảng
    myPrompts.push(newPrompt);

    // Render lại danh sách
    renderList();

    // Xóa input
    promptInput.value = "";

});