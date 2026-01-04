# Hướng dẫn tìm kiếm ứng viên để chat

## Tính năng mới đã thêm

Tôi đã thêm chức năng **tìm kiếm ứng viên để bắt đầu cuộc trò chuyện mới** vào trang Messages của Recruiter.

## Cách sử dụng

### 1. Vào trang Tin nhắn (Messages)
- Đăng nhập với tài khoản Recruiter
- Vào menu "Tin nhắn" hoặc "Messages"

### 2. Nhấn nút "Tin nhắn mới"
- Ở góc trên bên phải của sidebar, bạn sẽ thấy nút màu xanh lá "Tin nhắn mới" với icon dấu cộng (+)
- Nhấn vào nút này

### 3. Tìm kiếm ứng viên
- Một modal (cửa sổ pop-up) sẽ hiện ra với tiêu đề "Tin nhắn mới"
- Nhập tên hoặc email của ứng viên vào ô tìm kiếm
- Hệ thống sẽ tự động tìm kiếm sau khi bạn nhập ít nhất 2 ký tự
- Kết quả tìm kiếm sẽ hiển thị danh sách các ứng viên phù hợp

### 4. Chọn ứng viên để chat
- Nhấn vào ứng viên bạn muốn nhắn tin
- Modal sẽ đóng lại và cuộc trò chuyện với ứng viên đó sẽ được mở
- Bạn có thể bắt đầu gửi tin nhắn ngay lập tức

## Các trường hợp đặc biệt

### Nếu đã có cuộc trò chuyện với ứng viên
- Hệ thống sẽ tự động chuyển đến cuộc trò chuyện đã có thay vì tạo mới
- Không có cuộc trò chuyện trùng lặp

### Nếu không tìm thấy ứng viên
- Kiểm tra lại từ khóa tìm kiếm
- Đảm bảo ứng viên đã đăng ký trong hệ thống
- Thử tìm kiếm bằng email thay vì tên

## Thông tin hiển thị trong kết quả tìm kiếm

Mỗi ứng viên trong kết quả tìm kiếm sẽ hiển thị:
- **Avatar**: Ảnh đại diện của ứng viên
- **Tên**: Họ và tên đầy đủ
- **Email**: Địa chỉ email
- **Kỹ năng**: Tối đa 3 kỹ năng đầu tiên (nếu có)

## Lưu ý kỹ thuật

### Các file đã được chỉnh sửa:
- `d:\NHAP\fe\src\pages\recruiter\Messages.jsx`

### Các thay đổi chính:
1. Thêm state quản lý modal và tìm kiếm ứng viên
2. Thêm hàm `searchCandidates()` để tìm kiếm ứng viên qua API
3. Thêm hàm `handleStartConversation()` để bắt đầu cuộc trò chuyện mới
4. Thêm nút "Tin nhắn mới" vào header
5. Thêm modal tìm kiếm với giao diện thân thiện

### API được sử dụng:
- `recruiterService.searchCandidates()` - Tìm kiếm ứng viên theo từ khóa

## Demo

1. Nhấn nút "Tin nhắn mới"
2. Nhập "nguyen" vào ô tìm kiếm
3. Chọn một ứng viên từ danh sách
4. Bắt đầu chat!

---

**Tác giả**: Antigravity AI Assistant  
**Ngày tạo**: 2026-01-01
