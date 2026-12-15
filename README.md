# Tu Tiên – Hoang Dã Rồng

Game tu tiên pixel art chơi ngang màn hình (HTML5 Canvas, không cần thư viện).

## Chạy game

- Mở trực tiếp `index.html` bằng trình duyệt, hoặc
- Chạy server tĩnh: `python3 -m http.server` rồi mở `http://localhost:8000`.
- Đưa lên GitHub Pages: Settings → Pages → chọn nhánh `main`, thư mục `/ (root)`.

## Điều khiển

- Di chuyển: kéo cần bên trái, hoặc W/A/S/D / phím mũi tên
- Nút bên phải: Đánh, Chạy (Shift), Tu luyện, Phóng
- Bảng hệ thống: nút ☰ góc trái trên, hoặc phím C / Tab (mở bảng không làm dừng game)
- Thu phóng: chụm hai ngón hoặc cuộn chuột

## Cấu trúc thư mục

```
index.html        Khung HTML (HUD, bảng hệ thống, menu)
css/
  base.css        Biến màu, canvas, nút điều khiển, toast
  panel.css       Bảng hệ thống
  menu.css        Menu chính và đặt tên
js/               (nạp theo đúng thứ tự trong index.html)
  core.js         Canvas, kích thước màn hình, nạp ảnh
  state.js        Trạng thái nhân vật / heo rừng, phím bàn phím
  input.js        Cần điều khiển, cảm ứng, nút hành động
  map-home.js     Bản đồ Gia Viên, va chạm, camera
  map-wild.js     Bản đồ Hoang Dã (dựng từ tileset), va chạm
  scene.js        Chuyển cảnh, banner
  ui.js           Toàn màn hình, toast, bảng hệ thống
  menu.js         Menu chính, đặt tên, bắt đầu game
  player.js       Vẽ nhân vật, kinh nghiệm, nhận sát thương
  boar.js         Heo rừng: AI, bị đánh, vẽ
  main.js         Vòng lặp game, khởi động
assets/           Ảnh sprite, bản đồ, atlas
```

Các file JS là script thường (không phải ES module) và dùng chung biến toàn cục,
nên **thứ tự thẻ `<script>` trong `index.html` quan trọng**.
