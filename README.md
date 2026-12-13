# Rắn săn mồi P2P

Trang game dùng PeerJS/WebRTC để truyền trạng thái trận đấu trực tiếp giữa hai trình duyệt. Máy chủ Node chỉ phục vụ trang web, trạng thái online và signaling để hai thiết bị tìm thấy nhau.

## Chạy local

```sh
npm install
npm start
```

Mở `http://localhost:3000` trên hai thiết bị cùng mạng để thử. Để kết nối qua Internet/4G, triển khai server lên một dịch vụ hỗ trợ Node.js và WebSocket.

## Triển khai lên Render

1. Mở [Render Blueprint](https://render.com/deploy?repo=https://github.com/chanthanhvu2014-cpu/nake) và đăng nhập.
2. Kết nối repository `chanthanhvu2014-cpu/nake`, chọn tạo Blueprint từ `render.yaml`, rồi triển khai.
3. Khi dịch vụ báo **Live**, mở URL `https://<tên-dịch-vụ>.onrender.com` trên các thiết bị. Người chơi đặt tên, chọn **Mời chơi** cạnh người đang online; người nhận chấp nhận lời mời.

Gói Render miễn phí có thể đưa dịch vụ vào trạng thái ngủ khi không có hoạt động. Lần mở đầu sau thời gian ngủ có thể cần chờ dịch vụ khởi động.
