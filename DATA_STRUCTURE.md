# Vietnam Travel Guide — Mock Data Structure

**Version:** 1.0  
**Backend:** Node.js + Express.js  
**Data Storage:** JavaScript Objects / Arrays  
**Database:** Không sử dụng  
**API Base Path:** `/api/v1`

---

## 1. Tổng quan

Backend cung cấp dữ liệu địa điểm du lịch Việt Nam thông qua REST API, sử dụng phương thức `GET`.

Dữ liệu được xây dựng sẵn trong hai file JavaScript:

```text
src/
└── data/
    ├── categories.js
    └── places.js
```

### Nguyên tắc thiết kế

- Mỗi Category có một ID duy nhất.
- Mỗi Place có một ID duy nhất và cố định.
- Một Place có thể thuộc nhiều Category.
- Quan hệ giữa Place và Category được thể hiện bằng `categoryIds`.
- Mỗi object trong `places.js` chứa đầy đủ dữ liệu của PlaceDetail.
- API danh sách chỉ trả về các trường cơ bản của Place.
- API chi tiết trả về toàn bộ thông tin của PlaceDetail.
- Những thuộc tính không có dữ liệu có thể sử dụng `null`.
- Các trường dạng danh sách sử dụng mảng rỗng `[]` khi không có dữ liệu.
- Không cần tạo bảng hoặc quan hệ trong database.

---

# 2. Category Data Structure

## 2.1. Các thuộc tính

| Field | JavaScript Type | Required | Description |
|---|---|---|---|
| `id` | string | Yes | Mã danh mục duy nhất |
| `name` | string | Yes | Tên danh mục tiếng Việt |
| `description` | string / null | No | Mô tả ngắn về danh mục |
| `imageUrl` | string / null | No | URL ảnh đại diện |

**Lưu ý:** Không sử dụng `iconName`. Android sẽ tự ánh xạ `category.id` sang Drawable Resource tương ứng.

## 2.2. Danh sách Category đề xuất

| ID | Name | Mô tả |
|---|---|---|
| `nature` | Thiên nhiên | Núi, rừng, hồ, thác nước và thắng cảnh tự nhiên |
| `history` | Lịch sử | Di tích, chiến trường và công trình lịch sử |
| `culture` | Văn hóa | Làng nghề, không gian văn hóa và di sản |
| `beach` | Biển đảo | Bãi biển, đảo và vịnh |
| `architecture` | Kiến trúc | Công trình kiến trúc nổi bật |
| `ecotourism` | Sinh thái | Rừng quốc gia, khu bảo tồn và du lịch sinh thái |
| `spiritual` | Tâm linh | Chùa, đền, miếu và địa điểm tín ngưỡng |
| `entertainment` | Giải trí | Khu vui chơi và địa điểm giải trí |

## 2.3. Mẫu categories.js

```javascript
const categories = [
    {
        id: "nature",
        name: "Thiên nhiên",
        description: "Các danh lam thắng cảnh thiên nhiên.",
        imageUrl: null
    },
    {
        id: "history",
        name: "Lịch sử",
        description: "Các di tích lịch sử và di sản.",
        imageUrl: null
    },
    {
        id: "culture",
        name: "Văn hóa",
        description: "Các địa điểm mang giá trị văn hóa.",
        imageUrl: null
    },
    {
        id: "beach",
        name: "Biển đảo",
        description: "Các bãi biển, hòn đảo và vịnh du lịch.",
        imageUrl: null
    }
];

module.exports = categories;
```

---

# 3. Place Data Structure

`Place` là dữ liệu rút gọn để hiển thị địa điểm trên HomeFragment, ExploreFragment và các danh sách RecyclerView.

## 3.1. Các thuộc tính

| Field | JavaScript Type | Required | Description |
|---|---|---|---|
| `id` | string | Yes | ID địa điểm |
| `name` | string | Yes | Tên địa điểm |
| `shortDescription` | string / null | No | Giới thiệu ngắn |
| `thumbnailUrl` | string / null | No | URL ảnh đại diện |
| `address` | string / null | No | Địa chỉ |
| `province` | string / null | No | Tỉnh/thành |
| `latitude` | number / null | No | Vĩ độ |
| `longitude` | number / null | No | Kinh độ |
| `categoryIds` | string[] | Yes | Danh sách ID danh mục |
| `featured` | boolean | Yes | Địa điểm nổi bật |

### Quy tắc

- `id` phải duy nhất và không thay đổi.
- `categoryIds` chỉ chứa ID tồn tại trong `categories.js`.
- `featured` sử dụng `true` hoặc `false`.
- `latitude` nằm trong khoảng -90 đến 90.
- `longitude` nằm trong khoảng -180 đến 180.
- `thumbnailUrl` sử dụng URL đầy đủ có thể truy cập từ Android.
- Không cần các trường `rating`, `reviewCount` hoặc `sourceRefs`.

## 3.2. Ví dụ Place

```javascript
{
    id: "place_001",
    name: "Vịnh Hạ Long",
    shortDescription: "Danh thắng thiên nhiên nổi tiếng với những đảo đá vôi.",
    thumbnailUrl: "https://example.com/images/ha-long.jpg",
    address: "Quảng Ninh, Việt Nam",
    province: "Quảng Ninh",
    latitude: 20.9101,
    longitude: 107.1839,
    categoryIds: ["nature", "beach"],
    featured: true
}
```

---

# 4. PlaceDetail Data Structure

`PlaceDetail` chứa toàn bộ các thuộc tính của Place và bổ sung thông tin phục vụ màn hình chi tiết địa điểm.

Trong backend, không cần tạo hai bộ dữ liệu riêng. Mỗi phần tử trong `places.js` là một object PlaceDetail đầy đủ.

## 4.1. Nhóm A — Thông tin cơ bản

Kế thừa toàn bộ các trường của Place:

```text
id
name
shortDescription
thumbnailUrl
address
province
latitude
longitude
categoryIds
featured
```

## Danh sách địa điểm theo tỉnh

| Tên địa điểm (name) | Tỉnh/thành phố (province) |
| :---- | :---- |
| vịnh hạ long | quảng ninh |
| cầu tràng tiền | huế |
| núi ngự bình | huế |
| đồi vọng cảnh | huế |
| chùa thiên mụ | huế |
| cầu rộng | đà nẵng |
| cầu thuận phước | đà nẵng |
| biển mỹ khê | đà nẵng |
| biển non nước | đà nẵng |
| biển xuân thiều | đà nẵng |
| tháp bà ponagar | khánh hòa |
| viện hải dương học | khánh hòa |
| vịnh vân phong | khánh hòa |
| suối hồng | bình thuận |
| cù lao câu | bình thuận |
| làng chài mũi né | bình thuận |
| phố cổ hội an | đà nẵng |
| thác bản giốc | cao bằng |
| chùa phật tích trúc lâm | cao bằng |
| bến nhà rồng | thành phố hồ chí minh |
| dinh độc lập | thành phố hồ chí minh |
| địa đạo củ chi | thành phố hồ chí minh |
| động phong nha \- kẻ bàng | quảng bình |
| biển đồ sơn | hải phòng |
| đảo cát bà | hải phòng |
| khu di tích lam kinh | thanh hóa |
| thành nhà hồ | thanh hóa |
| đảo lý sơn | quảng ngãi |
| bến ninh kiều | cần thơ |
| nhà cổ bình thủy | cần thơ |
| văn miếu quốc tử giám | hà nội |
| chùa trấn quốc | hà nội |
| hoàng thành thăng long | hà nội |
| cồn quy | bến tre |
| cồn phụng | bến tre |
| cao nguyên đá đồng văn | hà giang |
` đây là danh sách các tên (name) và tỉnh (province) tương ứng để dùng để tạo mock data. Hãy dựa trên những tên và tỉnh trong danh sách để tạo không tự ý tạo thêm bên ngoài nội dung. Những field còn lại từ tự do tạo mock data theo những yêu cầu cũ trong file`

## 4.2. Nhóm B — Nội dung giới thiệu

| Field | Type | Required | Description |
|---|---|---|---|
| `description` | string / null | No | Giới thiệu tổng quan |
| `history` | string / null | No | Lịch sử hình thành và phát triển |
| `culturalValue` | string / null | No | Giá trị lịch sử, văn hóa |
| `highlights` | string / null | No | Những điểm nổi bật |
| `architecture` | string / null | No | Đặc điểm kiến trúc |

Các thuộc tính này phục vụ những mục nội dung trong màn hình chi tiết.

Không bắt buộc tất cả địa điểm đều phải có `history` hoặc `architecture`.

## 4.3. Nhóm C — Thông tin tham quan

| Field | Type | Required | Description |
|---|---|---|---|
| `openingHours` | string / null | No | Giờ mở cửa |
| `ticketPriceInfo` | string / null | No | Thông tin giá vé |
| `recommendedDuration` | string / null | No | Thời lượng tham quan đề xuất |
| `bestTimeToVisit` | string / null | No | Thời điểm thích hợp để tham quan |
| `transportation` | string / null | No | Hướng dẫn di chuyển |
| `visitTips` | string / null | No | Kinh nghiệm và lưu ý |
| `officialWebsite` | string / null | No | Website chính thức |
| `contactPhone` | string / null | No | Số điện thoại liên hệ |

**Lưu ý:** Giá vé và giờ hoạt động được lưu dưới dạng string để linh hoạt với nhiều hình thức tham quan.

## 4.4. Nhóm D — Nội dung bổ sung

| Field | Type | Required | Description |
|---|---|---|---|
| `activities` | string[] | Yes | Các hoạt động trải nghiệm |
| `tags` | string[] | Yes | Nhãn mô tả địa điểm |
| `images` | PlaceImage[] | Yes | Thư viện hình ảnh |

Nếu không có dữ liệu, sử dụng:

```javascript
activities: [],
tags: [],
images: []
```

## 4.5. Nhóm E — Nguồn và cập nhật

| Field | Type | Required | Description |
|---|---|---|---|
| `sourceUrl` | string / null | No | Đường dẫn nguồn tham khảo |
| `wikipediaUrl` | string / null | No | Liên kết Wikipedia |
| `lastUpdatedAt` | string / null | No | Thời điểm cập nhật dữ liệu |
| `verifiedAt` | string / null | No | Thời điểm xác minh thông tin |

Các trường thời gian sử dụng ISO 8601 UTC:

```text
2026-12-01T08:00:00Z
```

---

# 5. PlaceImage Data Structure

`PlaceImage` là object nằm bên trong mảng `images` của PlaceDetail.

## 5.1. Các thuộc tính

| Field | Type | Required | Description |
|---|---|---|---|
| `url` | string | Yes | URL hình ảnh |
| `thumbnailUrl` | string / null | No | URL ảnh thu nhỏ |
| `caption` | string / null | No | Chú thích ảnh |
| `author` | string / null | No | Tác giả |
| `sourceUrl` | string / null | No | Nguồn ảnh |
| `license` | string / null | No | Giấy phép sử dụng |

## 5.2. Ví dụ

```javascript
{
    url: "https://example.com/images/ha-long-01.jpg",
    thumbnailUrl: "https://example.com/images/ha-long-01-thumb.jpg",
    caption: "Toàn cảnh Vịnh Hạ Long",
    author: null,
    sourceUrl: null,
    license: null
}
```

---

# 6. Template hoàn chỉnh cho places.js

Đây là template có đầy đủ các thuộc tính của PlaceDetail.

Có thể sao chép object này và thay đổi dữ liệu để tạo thêm nhiều địa điểm.

```javascript
const places = [
    {
        // =====================================
        // A. BASIC INFORMATION
        // =====================================

        id: "place_001",
        name: "Tên địa điểm",

        shortDescription: "Mô tả ngắn về địa điểm.",
        thumbnailUrl: "https://example.com/images/place.jpg",

        address: "Địa chỉ địa điểm",
        province: "Tên tỉnh/thành phố",

        latitude: null,
        longitude: null,

        categoryIds: ["nature"],
        featured: false,

        // =====================================
        // B. INTRODUCTION
        // =====================================

        description: "Nội dung giới thiệu tổng quan...",
        history: "Nội dung lịch sử...",
        culturalValue: "Giá trị văn hóa hoặc lịch sử...",
        highlights: "Các điểm nổi bật...",
        architecture: null,

        // =====================================
        // C. VISITOR INFORMATION
        // =====================================

        openingHours: "Thông tin giờ hoạt động",
        ticketPriceInfo: "Thông tin giá vé",
        recommendedDuration: "2–3 giờ",
        bestTimeToVisit: "Thời điểm thích hợp",
        transportation: "Hướng dẫn di chuyển",
        visitTips: "Những điều cần lưu ý",

        officialWebsite: null,
        contactPhone: null,

        // =====================================
        // D. ADDITIONAL CONTENT
        // =====================================

        activities: [
            "Tham quan",
            "Chụp ảnh",
            "Khám phá"
        ],

        tags: [
            "Du lịch",
            "Khám phá"
        ],

        images: [
            {
                url: "https://example.com/images/place-01.jpg",
                thumbnailUrl: null,
                caption: "Hình ảnh địa điểm",
                author: null,
                sourceUrl: null,
                license: null
            }
        ],

        // =====================================
        // E. SOURCE & METADATA
        // =====================================

        sourceUrl: null,
        wikipediaUrl: null,

        lastUpdatedAt: "2026-12-01T08:00:00Z",
        verifiedAt: null
    }
];

module.exports = places;
```

**Quan trọng:** Các URL `example.com` chỉ là placeholder. Phải thay bằng URL ảnh thật hoặc URL ảnh được phục vụ từ thư mục `public/images/`.

---

# 7. Quy tắc xử lý dữ liệu trên Backend

## 7.1. API GET /categories

**Endpoint:**

```http
GET /api/v1/categories
```

**Nguồn dữ liệu:**

```javascript
const categories = require("../data/categories");
```

Trả về toàn bộ mảng Category.

## 7.2. API GET /places

**Endpoint:**

```http
GET /api/v1/places
```

API trả về danh sách Place rút gọn.

Các trường cần trả về:

```javascript
const placeListFields = [
    "id",
    "name",
    "shortDescription",
    "thumbnailUrl",
    "address",
    "province",
    "latitude",
    "longitude",
    "categoryIds",
    "featured"
];
```

Không trả về các trường chi tiết như `history`, `description`, `images`, `activities` trong endpoint này.

Backend hỗ trợ:

- Lọc theo `category`.
- Lọc theo `province`.
- Tìm kiếm bằng `search`.
- Lọc địa điểm nổi bật bằng `featured`.
- Phân trang bằng `page` và `limit`.

## 7.3. API GET /places/:id

**Endpoint:**

```http
GET /api/v1/places/:id
```

Backend tìm địa điểm theo ID:

```javascript
const place = places.find(item => item.id === req.params.id);
```

Nếu tìm thấy, trả về toàn bộ object PlaceDetail.

Nếu không tìm thấy, trả HTTP 404.

---

# 8. Quy tắc tổ chức Mock Data

## 8.1. Quy tắc ID

Địa điểm:

```text
place_001
place_002
place_003
...
```

Danh mục:

```text
nature
history
culture
beach
architecture
ecotourism
spiritual
entertainment
```

Không được sử dụng trùng ID cho hai địa điểm hoặc hai danh mục.

## 8.2. Quan hệ Category — Place

Một Place có thể thuộc nhiều Category.

Ví dụ:

```javascript
categoryIds: ["history", "culture", "architecture"]
```

Các ID này phải có trong `categories.js`.

## 8.3. Quy tắc null

Nếu chưa có thông tin, sử dụng `null`:

```javascript
architecture: null,
officialWebsite: null,
contactPhone: null
```

Không nên sử dụng chuỗi `"null"` hoặc `"undefined"`.

## 8.4. Quy tắc danh sách

Sử dụng mảng rỗng khi không có dữ liệu:

```javascript
activities: [],
tags: [],
images: []
```

Không sử dụng `null` cho ba trường danh sách trên.

## 8.5. Quy tắc hình ảnh

- `thumbnailUrl` dùng để hiển thị ảnh trên card.
- `images` dùng cho thư viện ảnh trong màn hình chi tiết.
- Có thể dùng chung một ảnh cho thumbnail và gallery.
- URL ảnh phải truy cập được từ Android Emulator hoặc thiết bị thật.
- Với ảnh mock tải từ Internet, cần sử dụng nguồn được phép và ghi công khi cần.

## 8.6. Quy tắc nội dung

- `shortDescription`: Nên ngắn, khoảng 1–2 câu.
- `description`: Có thể viết thành nhiều đoạn.
- `history`: Phù hợp với các địa điểm lịch sử.
- `architecture`: Chỉ sử dụng cho địa điểm có đặc điểm kiến trúc đáng giới thiệu.
- `highlights`: Mô tả những điểm nổi bật.
- `activities`: Danh sách hoạt động, không cần viết thành đoạn văn dài.

Trong đồ án, nội dung có thể được mock để kiểm thử chức năng. Tuy nhiên, nên gắn nhãn dữ liệu minh họa cho những thông tin không được xác minh như giá vé hoặc giờ mở cửa.

---

# 9. Đề xuất quy mô Mock Data

| Dữ liệu | Số lượng đề xuất |
|---|---|
| Categories | 8 danh mục |
| Places | 30–50 địa điểm |
| Featured Places | 8–12 địa điểm |
| Hình ảnh mỗi PlaceDetail | 2–5 ảnh |
| Activities mỗi địa điểm | 2–5 hoạt động |
| Tags mỗi địa điểm | 2–4 nhãn |

Nên phân bổ địa điểm giữa nhiều tỉnh/thành, nhiều loại hình để kiểm thử chức năng lọc.

Một số địa điểm nên có đầy đủ nội dung, một số cố tình để thiếu các trường tùy chọn nhằm kiểm thử cách Android hiển thị khi dữ liệu không đầy đủ.

---

# 10. Tổng kết

Backend mock data của Vietnam Travel Guide chỉ cần:

```text
categories.js
    └── Array<Category>

places.js
    └── Array<PlaceDetail>
```

Không cần tạo file dữ liệu `placeDetails.js` riêng.

**Ba endpoint chính:**

```http
GET /api/v1/categories
GET /api/v1/places
GET /api/v1/places/:id
```

**Ánh xạ sang Android Java:**

| Backend | Android Model |
|---|---|
| Category Object | `Category.java` |
| Place List Response | `Place.java` |
| Place Detail Response | `PlaceDetail.java` |
| PlaceImage Object | `PlaceImage.java` |

`FavoritePlace.java` không cần xuất hiện trong backend vì dữ liệu yêu thích được quản lý riêng bằng SQLite trên thiết bị Android.

**Nguyên tắc cuối cùng:** Backend chịu trách nhiệm cung cấp dữ liệu địa điểm. Android chịu trách nhiệm trình bày dữ liệu, quản lý giao diện và lưu trạng thái yêu thích của người dùng.