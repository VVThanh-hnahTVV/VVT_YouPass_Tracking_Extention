# YouPass Practice Tracker

Tiếng Việt | [English](README.en.md)

Tiện ích mở rộng cho Google Chrome giúp theo dõi số bài luyện tập trên youpass.vn theo ngày và theo tuần. Người dùng tự ghi nhận mỗi bài đã hoàn thành bằng một lần bấm vào biểu tượng nổi trên trang, đặt mục tiêu hằng ngày và xem lại tiến độ qua trang thống kê.

## Mục đích

youpass.vn không cung cấp bộ đếm số bài theo ngày hay chuỗi ngày luyện tập liên tiếp. Tiện ích này bổ sung phần đó theo cách nhẹ nhất có thể: một biểu tượng nhỏ, một lần bấm cho mỗi bài, cùng cơ chế ghi nhận nhằm duy trì thói quen học đều đặn.

## Tính năng

**Biểu tượng nổi trên trang**
- Hiện hoặc ẩn bằng phím tắt, mặc định Alt+Shift+Y.
- Bấm một lần để cộng 1 bài. Bấm chuột phải hoặc dùng nút trừ để hoàn tác khi bấm nhầm.
- Kéo để đổi vị trí, vị trí được ghi nhớ giữa các lần mở.
- Nhãn bên dưới hiển thị số bài hôm nay trên mục tiêu, bấm vào nhãn để đổi mục tiêu.
- Nút trừ và nút mở thống kê chỉ xuất hiện khi rê chuột vào biểu tượng.
- Hình nhân vật thay đổi theo năm mức tiến độ: chưa làm bài, dưới 50% mục tiêu, từ 50% đến dưới 100%, đạt mục tiêu, vượt mục tiêu.

**Phản hồi khi hoàn thành bài**
- Mỗi bài: hiệu ứng nảy, chữ cộng điểm bay lên, confetti nhỏ và một câu động viên.
- Đạt 50% mục tiêu: biểu ngữ giữa màn hình.
- Đạt 100% mục tiêu: biểu ngữ lớn, pháo hoa toàn màn hình và âm thanh.
- Vượt mục tiêu: biểu ngữ bonus.
- Chuỗi 3, 7, 14 và 30 ngày liên tiếp đạt mục tiêu: biểu ngữ riêng.
- Mỗi mốc chỉ chúc mừng một lần trong ngày để không gây xao nhãng khi đang làm bài.
- Ba chế độ hiệu ứng: đầy đủ, gọn và tắt. Chế độ đầy đủ tự chuyển sang gọn khi hệ điều hành bật giảm chuyển động.

**Trang thống kê**
- Tổng quan hôm nay: số bài, tiến độ theo vòng tròn, chuỗi ngày hiện tại, số bài trong tuần, tổng số bài.
- Dải bảy ngày của tuần hiện tại, tuần bắt đầu từ thứ Hai.
- Biểu đồ cột theo ngày trong 7 hoặc 30 ngày, có đường mục tiêu và chế độ xem dạng bảng.
- Lịch nhiệt 12 tháng gần nhất.
- Tổng số bài theo tuần trong 8 tuần gần nhất.
- Chín huy hiệu thành tích, tính từ dữ liệu đã có.
- Cài đặt mục tiêu, hiệu ứng, âm thanh; xuất và nhập dữ liệu dạng JSON để sao lưu.

## Hình ảnh minh họa

Ảnh trang thống kê dùng dữ liệu mẫu do tạo ngẫu nhiên, không phải dữ liệu thật.

![Trang thống kê](docs/screenshots/statistics.png)

Năm mức hình nhân vật, đổi theo tiến độ trong ngày:

![Năm mức hình nhân vật](docs/screenshots/character-levels.png)

Biểu ngữ hiển thị khi đạt mục tiêu ngày (hiệu ứng pháo hoa toàn màn hình không có trong ảnh tĩnh):

![Biểu ngữ đạt mục tiêu](docs/screenshots/goal-reached.png)

## Cài đặt

Tiện ích chưa phát hành trên Chrome Web Store, cài đặt ở chế độ nhà phát triển:

1. Mở `chrome://extensions`.
2. Bật **Developer mode** ở góc trên bên phải.
3. Chọn **Load unpacked** và chọn thư mục `youpass-tracker`.
4. Mở hoặc tải lại các tab youpass.vn đang mở.

Sau khi chỉnh sửa mã nguồn hoặc hình ảnh, bấm nút tải lại của tiện ích trong `chrome://extensions`, sau đó tải lại trang youpass.vn.

## Sử dụng

1. Vào youpass.vn và nhấn Alt+Shift+Y để hiện biểu tượng.
2. Hoàn thành một bài luyện tập, sau đó bấm vào biểu tượng để ghi nhận.
3. Bấm vào nhãn dưới biểu tượng để đặt mục tiêu số bài mỗi ngày.
4. Mở trang thống kê bằng nút trên biểu tượng khi rê chuột, hoặc bằng biểu tượng tiện ích trên thanh công cụ của Chrome.

Để đổi phím tắt, vào `chrome://extensions/shortcuts` và chọn lệnh "Hiện/ẩn icon đếm bài". Nếu tổ hợp mặc định trùng với phần mềm khác trên hệ điều hành, cần gán tổ hợp khác.

## Dữ liệu và quyền riêng tư

- Toàn bộ dữ liệu lưu cục bộ bằng `chrome.storage.local` trong trình duyệt. Tiện ích không gửi dữ liệu ra ngoài, không dùng máy chủ và không có phân tích sử dụng.
- Tiện ích không đọc nội dung, tài khoản hay kết quả bài làm trên youpass.vn. Số bài hoàn toàn do người dùng tự ghi nhận.
- Quyền sử dụng: `storage`, và quyền chạy trên `https://youpass.vn/*` để hiển thị biểu tượng.
- Cấu trúc dữ liệu:

| Khóa | Ý nghĩa |
|---|---|
| `goal` | Mục tiêu số bài mỗi ngày |
| `days` | Đối tượng ánh xạ ngày (`YYYY-MM-DD`, giờ địa phương) sang số bài |
| `widget` | Trạng thái hiện/ẩn và vị trí biểu tượng |
| `sound` | Bật hoặc tắt âm thanh |
| `fx` | Chế độ hiệu ứng: `full`, `lite`, `off` |
| `celebrated` | Các mốc đã chúc mừng trong ngày hiện tại |

Dữ liệu chỉ nằm trong hồ sơ Chrome hiện tại. Nên xuất JSON từ trang thống kê định kỳ, đặc biệt trước khi gỡ tiện ích hoặc đổi máy, vì gỡ tiện ích sẽ xóa dữ liệu.

## Cấu trúc thư mục

```
youpass-tracker/
  manifest.json      Khai báo tiện ích (Manifest V3)
  background.js      Service worker: phím tắt, mở trang thống kê
  lib.js             Logic dùng chung: ngày, tuần, mức tiến độ, streak, huy hiệu
  content.js         Biểu tượng nổi và hiệu ứng chúc mừng trên youpass.vn
  stats.html         Trang thống kê
  stats.css
  stats.js
  fonts.css          Khai báo font đóng gói sẵn
  assets/
    icons/           Hình nhân vật (lv0 đến lv4) và logo (16, 48, 128 px)
    fonts/           Baloo 2 và Be Vietnam Pro (định dạng woff2)
    originals/       Ảnh gốc độ phân giải cao
  docs/
    screenshots/     Ảnh minh họa dùng trong README
```

## Tùy chỉnh

- **Hình nhân vật:** thay các tệp `lv0.png` đến `lv4.png` trong `assets/icons/`. Ảnh PNG vuông, nền trong suốt, kích thước khuyến nghị 256x256. Thứ tự mức: chưa làm bài, dưới 50%, từ 50%, đạt mục tiêu, vượt mục tiêu.
- **Logo tiện ích:** thay `logo-16.png`, `logo-48.png`, `logo-128.png`.
- **Câu động viên và nội dung biểu ngữ:** chỉnh các mảng `QUOTES`, `GOAL_QUOTES`, `OVER_QUOTES` ở đầu `content.js`.
- **Mốc chuỗi ngày được chúc mừng:** chỉnh `STREAK_MARKS` trong `content.js`.
- **Màu sắc trang thống kê:** các biến CSS ở đầu `stats.css`.

## Quy ước tính toán

- Ngày tính theo múi giờ của máy; ngày mới bắt đầu lúc nửa đêm theo giờ địa phương.
- Tuần bắt đầu từ thứ Hai và kết thúc vào Chủ nhật.
- Một ngày được tính là đạt mục tiêu khi số bài lớn hơn hoặc bằng mục tiêu hiện tại. Khi đổi mục tiêu, các thống kê chuỗi ngày và huy hiệu được tính lại theo mục tiêu mới cho toàn bộ lịch sử.
- Chuỗi ngày hiện tại vẫn được giữ nếu hôm nay chưa đạt mục tiêu nhưng hôm qua đã đạt.

## Xử lý sự cố

| Hiện tượng | Cách xử lý |
|---|---|
| Nhấn phím tắt không có phản hồi | Tải lại tab youpass.vn. Kiểm tra tại `chrome://extensions/shortcuts` xem lệnh đã có phím gán chưa. |
| Biểu tượng hiện hình thay thế thay vì ảnh nhân vật | Kiểm tra các tệp `lv0.png` đến `lv4.png` có trong `assets/icons/` hay không. |
| Chữ biểu ngữ không đúng font | Tải lại tiện ích và tab youpass.vn; đảm bảo `fonts.css` và `assets/fonts/` còn nguyên. |
| Số liệu mất sau khi gỡ tiện ích | Dữ liệu nằm trong tiện ích và bị xóa khi gỡ. Khôi phục từ tệp JSON đã xuất bằng chức năng Nhập JSON. |
| Lỗi khi nạp tiện ích | Mở `chrome://extensions`, chọn Errors trên thẻ tiện ích và kiểm tra thông báo. |

## Giới hạn hiện tại

- Chỉ hoạt động trên Google Chrome và các trình duyệt nền Chromium hỗ trợ Manifest V3, chỉ trên miền youpass.vn.
- Số bài do người dùng tự ghi nhận, không đồng bộ với tài khoản trên youpass.vn.
- Dữ liệu không tự đồng bộ giữa các thiết bị; dùng xuất và nhập JSON để chuyển dữ liệu.

## Giấy phép phông chữ

Baloo 2 và Be Vietnam Pro được phân phối theo SIL Open Font License 1.1. Hình nhân vật thuộc quyền sở hữu của tác giả dự án.
