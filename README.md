# VietTravel API

Backend đơn giản dành cho ứng dụng Android **VietTravel**, cung cấp thông tin địa điểm du lịch Việt Nam qua REST API. Project phục vụ việc học và thực hành gọi API, đọc dữ liệu JSON, hiển thị danh sách và xem chi tiết trên Android.

Dữ liệu được lưu sẵn bằng JavaScript Object/Array trong project. Các API sử dụng phương thức `GET`, không cần database, tài khoản hay API key.

## Chức năng

- Lấy danh sách danh mục du lịch.
- Lấy danh sách tỉnh/thành không trùng từ dữ liệu địa điểm.
- Lấy danh sách địa điểm và phân trang.
- Lọc địa điểm theo danh mục, tỉnh/thành và trạng thái nổi bật.
- Tìm kiếm không phân biệt chữ hoa, chữ thường và dấu tiếng Việt.
- Xem đầy đủ thông tin của một địa điểm theo ID.
- Kiểm tra trạng thái hoạt động của server.

## Công nghệ

| Thành phần | Công nghệ |
| --- | --- |
| Runtime | Node.js |
| Web framework | Express.js |
| Dữ liệu | JavaScript Object/Array |
| Định dạng phản hồi | JSON |
| Công cụ hỗ trợ | dotenv, cors, morgan, nodemon |

## Cài đặt và chạy

Cài Node.js và npm, sau đó mở terminal tại thư mục project:

```bash
npm install
npm run dev
```

Lệnh `npm run dev` tự khởi động lại server khi mã nguồn thay đổi. Để chạy bình thường:

```bash
npm start
```

Server mặc định chạy tại `http://localhost:3000`. Có thể tạo file `.env` ở thư mục gốc để đổi cổng:

```env
PORT=3000
```

Khởi động lại server sau khi đổi cấu hình. Nếu PowerShell chặn file `npm.ps1`, dùng `npm.cmd install`, `npm.cmd run dev` hoặc `npm.cmd start` tương ứng.

Mở địa chỉ sau bằng trình duyệt hoặc Postman để kiểm tra:

```text
http://localhost:3000/api/v1/health
```

Phản hồi khi server hoạt động:

```json
{
  "success": true,
  "message": "Server is running",
  "data": {
    "status": "OK"
  }
}
```

## Các API

Base URL trên máy chạy backend: `http://localhost:3000/api/v1/`.

| Phương thức | Endpoint | Mô tả |
| --- | --- | --- |
| GET | `/health` | Kiểm tra server |
| GET | `/categories` | Lấy toàn bộ danh mục |
| GET | `/provinces` | Lấy các tỉnh/thành khác nhau có trong dữ liệu địa điểm |
| GET | `/places` | Lấy danh sách địa điểm rút gọn |
| GET | `/places/:id` | Lấy chi tiết một địa điểm |

### Danh sách tỉnh/thành

`GET /api/v1/provinces` lấy trực tiếp trường `province` từ dữ liệu trong `places.js`, loại bỏ giá trị `null`, giá trị không phải chuỗi và chuỗi rỗng. Khoảng trắng ở đầu/cuối tên được loại bỏ trước khi lọc trùng. Danh sách giữ thứ tự xuất hiện đầu tiên trong dữ liệu địa điểm.

Endpoint không cần tham số, không phân trang và không dùng file mock data riêng. `data` là mảng chuỗi để Android sử dụng trong bộ lọc tỉnh/thành. Nếu không có tỉnh/thành hợp lệ, API trả HTTP `200` với `data: []`.

Ví dụ phản hồi với dữ liệu mock hiện tại:

```json
{
  "success": true,
  "message": "Success",
  "data": [
    "Quảng Ninh",
    "Huế",
    "Đà Nẵng",
    "Khánh Hòa",
    "Bình Thuận",
    "Cao Bằng",
    "Thành phố Hồ Chí Minh",
    "Quảng Bình",
    "Hải Phòng",
    "Thanh Hóa",
    "Quảng Ngãi",
    "Cần Thơ",
    "Hà Nội",
    "Bến Tre",
    "Hà Giang"
  ]
}
```

Tên tỉnh/thành được giữ theo mock data. Sau khi người dùng chọn một giá trị, truyền tên đó vào tham số `province` của `GET /places` để lọc địa điểm; ví dụ `GET /api/v1/places?province=da+nang`.

### Danh sách địa điểm

`GET /places` hỗ trợ các query parameter sau:

| Tham số | Ý nghĩa | Mặc định | Ví dụ |
| --- | --- | --- | --- |
| `category` | Lọc theo ID danh mục | Không lọc | `beach` |
| `province` | Lọc theo tên tỉnh/thành đầy đủ, có thể nhập không dấu | Không lọc | `da nang` |
| `search` | Tìm trong tên, mô tả ngắn, địa chỉ và tỉnh/thành | Không lọc | `dinh doc lap` |
| `featured` | Lọc theo trạng thái nổi bật | Không lọc | `true` hoặc `false` |
| `page` | Trang cần lấy, bắt đầu từ 1 | `1` | `2` |
| `limit` | Số địa điểm trên mỗi trang | `5` | `10` |

Có thể kết hợp các tham số; địa điểm phải thỏa mãn tất cả điều kiện lọc. `page` và `limit` phải là số nguyên dương trong phạm vi số nguyên an toàn của JavaScript. Mỗi tham số chỉ nhận một giá trị.

Ví dụ gọi API:

```http
GET /api/v1/categories
GET /api/v1/provinces
GET /api/v1/places?page=1&limit=10
GET /api/v1/places?category=beach&province=da+nang
GET /api/v1/places?featured=true
GET /api/v1/places?search=dinh+doc+lap
GET /api/v1/places/place_001
```

Các ID danh mục hiện có: `nature`, `history`, `culture`, `beach`, `architecture`, `ecotourism`, `spiritual`, `entertainment`.

### Dữ liệu trả về

Phản hồi thành công có các trường `success`, `message` và `data`:

- `/categories`: `data` là mảng danh mục.
- `/provinces`: `data` là mảng tên tỉnh/thành không trùng, được lấy từ `places.js`.
- `/places`: `data` là mảng địa điểm với 10 trường cơ bản: `id`, `name`, `shortDescription`, `thumbnailUrl`, `address`, `province`, `latitude`, `longitude`, `categoryIds`, `featured`.
- `/places/:id`: `data` là một object chi tiết, bổ sung nội dung giới thiệu, lịch sử, thông tin tham quan, hoạt động, hình ảnh và các trường liên quan.

API danh sách địa điểm có thêm object `pagination` gồm `page`, `limit`, `totalItems`, `totalPages` và `hasNextPage`. `totalItems` được tính sau khi lọc. Android có thể dùng `hasNextPage` để quyết định có tải trang tiếp theo hay không.

Nếu không có kết quả hoặc trang yêu cầu vượt quá số trang, API danh sách trả HTTP `200` với `data: []`. Các trường tùy chọn trong dữ liệu có thể là `null`.

### Xử lý lỗi

| HTTP status | Mã lỗi | Ý nghĩa |
| --- | --- | --- |
| 400 | `INVALID_QUERY_PARAMETER` | Tham số không hợp lệ hoặc bị truyền lặp |
| 404 | `PLACE_NOT_FOUND` | Không tìm thấy địa điểm theo ID |
| 404 | `ENDPOINT_NOT_FOUND` | Đường dẫn API không tồn tại |
| 500 | `INTERNAL_ERROR` | Lỗi xử lý phía server |

Ví dụ khi không tìm thấy địa điểm:

```json
{
  "success": false,
  "message": "Place not found",
  "data": null,
  "error": {
    "code": "PLACE_NOT_FOUND"
  }
}
```

## Kết nối từ Android

Chọn Base URL theo môi trường chạy app:

| Môi trường | Base URL |
| --- | --- |
| Trình duyệt/Postman trên máy chạy backend | `http://localhost:3000/api/v1/` |
| Android Emulator của Android Studio | `http://10.0.2.2:3000/api/v1/` |
| Điện thoại thật cùng mạng LAN/Wi-Fi | `http://<IP-LAN-cua-may-tinh>:3000/api/v1/` |

Trong Android Emulator, `10.0.2.2` trỏ tới máy chạy backend; `localhost` trỏ tới chính Emulator. Xem [tài liệu địa chỉ mạng của Android Emulator](https://developer.android.com/studio/run/emulator-networking-address).

Với điện thoại thật, dùng IP LAN của máy tính, ví dụ `192.168.1.10`, và cho phép kết nối đến cổng `3000` qua tường lửa nếu cần. Khi đổi `PORT`, cập nhật cổng tương ứng trong Base URL.

App cần khai báo quyền truy cập Internet bên trong thẻ `<manifest>` của `AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
```

Tham khảo [hướng dẫn kết nối mạng trên Android](https://developer.android.com/develop/connectivity/network-ops/connecting). Khi gọi server local bằng HTTP, nếu gặp lỗi `CLEARTEXT communication not permitted`, cần cho phép HTTP trong cấu hình mạng của bản debug theo [hướng dẫn Network Security Configuration](https://developer.android.com/privacy-and-security/security-config#CleartextTrafficPermitted).

## Cấu trúc project

```text
viettravel-api/
├── src/
│   ├── controller/     # Xử lý yêu cầu, lọc dữ liệu và trả phản hồi
│   ├── data/           # Mock data: categories.js và places.js
│   ├── middlewares/    # Xử lý lỗi
│   ├── routes/         # Khai báo đường dẫn API
│   ├── app.js          # Cấu hình Express và middleware
│   └── server.js       # Khởi động server
├── DATA_STRUCTURE.md   # Mô tả cấu trúc dữ liệu
├── package.json
└── README.md
```

## Mock data

Sửa dữ liệu trực tiếp tại [categories.js](src/data/categories.js) và [places.js](src/data/places.js). Giữ ID duy nhất và bảo đảm các giá trị trong `categoryIds` tồn tại trong danh sách danh mục.

Dữ liệu phục vụ học tập và kiểm thử. Giá vé, giờ mở cửa và gợi ý tham quan được gắn nhãn minh họa; ảnh mẫu dùng để thử giao diện, không phải ảnh chụp thực tế của địa điểm.

Chi tiết các trường dữ liệu được mô tả trong [DATA_STRUCTURE.md](DATA_STRUCTURE.md). Chức năng lưu địa điểm yêu thích được quản lý ở phía ứng dụng Android.
