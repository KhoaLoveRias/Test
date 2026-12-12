# Đêm Đỏ — bản tự deploy lên Vercel

Site tĩnh (HTML/CSS/JS), không cần build, không cần Node. Chỉ có `/api/` được
`vercel.json` proxy sang nguồn phim (trình duyệt gọi cùng domain nên không dính CORS).

## Cách 1 — kéo thả bằng CLI (nhanh nhất, 2 phút)

```bash
npm i -g vercel      # nếu chưa có
cd demdo-vercel
vercel               # hỏi gì cứ Enter, lần đầu tạo project mới
vercel --prod        # đẩy lên domain chính
```

Xong, nó in ra link dạng `https://ten-project.vercel.app`.

## Cách 2 — qua GitHub

1. Tạo repo mới, up toàn bộ file trong thư mục này lên (nhớ có `vercel.json`).
2. Vào vercel.com → Add New → Project → chọn repo → Framework Preset: **Other**
   → Build Command: để trống → Output Directory: để trống → Deploy.

## Kiểm tra sau khi deploy

Mở `https://domain-cua-may/api/?ac=videolist&pg=1` — phải ra JSON (không phải 404/500).
Ra JSON là trang chủ sẽ có phim.

## Mục AI

Trên thanh danh mục có nút **✦ AI** — bấm vào là ra khu phim AI, chia 4 tab:

| Tab | Nội dung |
|---|---|
| Tất cả AI | trộn cả 3 loại bên dưới |
| Đổi mặt AI | phim ghép mặt bằng AI |
| AI Short | phim ngắn /短剧 làm bằng AI |
| AI Comic | truyện tranh động làm bằng AI |

Mã thể loại AI mỗi nguồn một khác, khai báo trong `app.js` ở mục `CFG.aiTags`
(`src[0]` là nguồn chính, `src[1]` `/api2/`, `src[2]` `/api3/`).
Nguồn nào không có thể loại đó thì bấm tab sẽ hiện nút **Đổi nguồn**.

## Đổi nguồn phim

Sửa `vercel.json` (rewrite `/api/`) và dòng `apis` đầu file `app.js`. Thêm nguồn thứ 4, 5
thì làm y hệt mẫu `/api2/`, `/api3/` rồi thêm `'/api4/'` vào mảng `apis`.

## Mấy lưu ý thật

- Vercel free chặn băng thông mềm; phim xem nhiều thì video vẫn chạy trực tiếp từ CDN
  của nguồn, Vercel chỉ lo phần HTML/JSON nên cũng không nặng lắm.
- Nội dung 18+ có thể bị report và bị gỡ domain. Bị gỡ thì đổi sang Cloudflare Pages
  hoặc VPS riêng — code này tĩnh, bê đi đâu cũng chạy, chỉ sửa lại rewrite là xong.
- Nếu một nguồn chết: sửa `vercel.json`, deploy lại, hoặc đổi thứ tự trong `apis`.
