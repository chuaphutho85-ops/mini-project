// ==========================================
// PHẦN 1: CẤU TRÚC DỮ LIỆU CỐT LÕI (OBJECT & ARRAY)
// ==========================================

// 1.1. Khởi tạo Object cấu hình hệ thống AI hiện tại
const currentSystemConfig = {
    engineName: "Gemini 1.5 Pro",
    temperature: 0.4,
    maxOutputTokens: 1024
};

// 1.2. Khởi tạo Mảng chứa danh sách các tùy chọn chuyên mục AI có sẵn
const availableTopics = [
    { id: "code", label: "💻 Lập Trình Viên Cao Cấp" },
    { id: "write", label: "✍️ Chuyên Gia Biên Tập Nội Dung" },
    { id: "translate", label: "🌐 Thông Dịch Viên Đa Ngôn Ngữ" }
];

// ==========================================
// PHẦN 2: ĐIỀU KHIỂN DOM & LOGIC TƯƠNG TÁC
// ==========================================

// 2.1. Đố tượng hóa các phần tử HTML vào JavaScript
const modelBadge = document.querySelector('#model-badge');
const topicSelect = document.querySelector('#topic-select');
const userInput = document.querySelector('#user-input');
const btnGenerate = document.querySelector('#btn-generate');
const outputText = document.querySelector('#output-text');
const statusIndicator = document.querySelector('#status-indicator');
const btnCopy = document.querySelector('#btn-copy');

// 2.2. Hàm khởi chạy ban đầu (Đổ dữ liệu từ biến vào cấu trúc HTML)
function initializeApp() {
    // Hiển thị thông số từ Object lên Badge
    modelBadge.textContent = `${currentSystemConfig.engineName} (Temp: ${currentSystemConfig.temperature})`;
    
    // Vòng lặp duyệt Mảng để sinh danh sách tùy chọn cho thẻ <select>
    availableTopics.forEach(topic => {
        const optionNode = document.createElement('option');
        optionNode.value = topic.id;
        optionNode.textContent = topic.label;
        topicSelect.appendChild(optionNode);
    });
}

// 2.3. Hàm xử lý logic bất đồng bộ giả lập quá trình kết nối AI Engine
async function simulateAIEngineProcessing(selectedTopic, detailContent) {
    // Thay đổi trạng thái hiển thị của hệ thống thông qua DOM
    statusIndicator.textContent = "⏳ Đang kết nối máy chủ AI...";
    statusIndicator.style.color = "#fbbf24"; // Màu vàng cảnh báo
    btnGenerate.disabled = true; // Khóa nút bấm để tránh spam dữ liệu

    // Cơ chế bất đồng bộ: Ép chương trình đợi 1500ms (1.5 giây) giả lập độ trễ mạng
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Xử lý chuỗi dữ liệu (Logic trộn Prompt Template)
    let promptRole = "";
    if (selectedTopic === "code") {
        promptRole = "Bạn là một kiến trúc sư phần mềm chuyên nghiệp sử dụng ES6+.";
    } else if (selectedTopic === "write") {
        promptRole = "Bạn là một chuyên gia sáng tạo nội dung có kỹ năng viết lôi cuốn.";
    } else {
        promptRole = "Bạn là một dịch thuật viên bản xứ có khả năng chuyển ngữ tự nhiên.";
    }

    const finalPromptStructure = `[Hệ Thống Thiết Lập]\n${promptRole}\n\n[Yêu Cầu Thực Thi]\n"${detailContent}"\n\n[Tham Số Cấu Hình]\n- Max_tokens: ${currentSystemConfig.maxOutputTokens}`;

    // Mở khóa nút bấm và khôi phục trạng thái hệ thống
    btnGenerate.disabled = false;
    statusIndicator.textContent = "🟢 Xử lý hoàn tất";
    statusIndicator.style.color = "#22c55e"; // Màu xanh thành công

    return finalPromptStructure;
}

// ==========================================
// PHẦN 3: ĐĂNG KÝ CÁC BỘ LẮNG NGHE SỰ KIỆN (EVENT LISTENERS)
// ==========================================

// Sự kiện 1: Nhấn nút Biên soạn Prompt
btnGenerate.addEventListener('click', async () => {
    const selectedValue = topicSelect.value;
    const rawText = userInput.value.trim();

    // Kiểm tra dữ liệu đầu vào (Validation)
    if (rawText === "") {
        alert("Vui lòng không để trống ô yêu cầu chi tiết!");
        return;
    }

    // Gọi hàm xử lý bất đồng bộ và đón nhận kết quả trả về bằng từ khóa await
    const resultPrompt = await simulateAIEngineProcessing(selectedValue, rawText);

    // Xuất kết quả cuối cùng ra màn hình giao diện
    outputText.textContent = resultPrompt;
    outputText.classList.remove('placeholder-text'); // Bỏ kiểu định dạng chữ mờ
});

// Sự kiện 2: Nhấn nút Sao chép dữ liệu
btnCopy.addEventListener('click', () => {
    const textContent = outputText.textContent;

    if (userInput.value.trim() === "" || textContent.includes("đang chờ lệnh")) {
        alert("Không có dữ liệu hợp lệ để sao chép!");
        return;
    }

    // Sử dụng API hệ thống để đưa văn bản vào bộ nhớ Clipboard
    navigator.clipboard.writeText(textContent).then(() => {
        const originalBtnText = btnCopy.textContent;
        btnCopy.textContent = "✅ Đã Lưu Bộ Nhớ!";
        
        // Thiết lập thời gian trả trạng thái nút về ban đầu sau 2 giây
        setTimeout(() => {
            btnCopy.textContent = originalBtnText;
        }, 2000);
    });
});

// Kích hoạt hàm khởi chạy khi toàn bộ file Javascript được nạp xong
initializeApp();