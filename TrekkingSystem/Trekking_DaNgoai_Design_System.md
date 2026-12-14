# DESIGN SYSTEM — TREKKING & DÃ NGOẠI

> Version: 1.0  
> Design direction: **WILD / HUMAN / EARTH**  
> Product: Nền tảng kết nối cộng đồng và lập kế hoạch cho các hoạt động Trekking & Dã ngoại  
> Frontend: ReactJS + TypeScript  
> Purpose: Tài liệu nguồn để AI/Antigravity đọc và áp dụng thống nhất cho toàn bộ giao diện.

---

## 1. DESIGN PHILOSOPHY

### 1.1 Concept

Design language của sản phẩm:

**WILD / HUMAN / EARTH**

- **WILD:** thiên nhiên, núi rừng, trekking, khám phá.
- **HUMAN:** con người, bạn đồng hành, cộng đồng, câu chuyện thật.
- **EARTH:** màu đất, xanh rừng, ảnh phong cảnh, cảm giác tự nhiên.

### 1.2 Product identity

Đây là:

> **Outdoor community + trip planning platform**

Không phải:

- website booking khách sạn;
- tour booking marketplace;
- mạng xã hội giống Facebook;
- dashboard SaaS doanh nghiệp;
- giao diện futuristic/AI.

Core product loop:

**DISCOVER → CONNECT → PLAN → GO → REVIEW → COMMUNITY**

### 1.3 Visual personality

| Thuộc tính | Mức độ |
|---|---:|
| Tự nhiên | 5/5 |
| Phiêu lưu | 5/5 |
| Cộng đồng | 5/5 |
| Hiện đại | 4/5 |
| Tin cậy | 4/5 |
| Công nghệ | 3/5 |
| Sang trọng | 3/5 |
| Corporate | 2/5 |

Ưu tiên cảm giác: tự nhiên, hiện đại, có chiều sâu, editorial, gần gũi, đáng tin và có chất outdoor.

---

## 2. ANTI-AI DESIGN RULES

Đây là các quy tắc bắt buộc để tránh giao diện có “mùi AI”.

### Không được lạm dụng

- gradient;
- glassmorphism;
- neon;
- màu tím kiểu SaaS;
- card bo tròn quá mức;
- shadow quá đậm;
- icon trang trí không cần thiết;
- animation không có mục đích;
- dashboard KPI trên các trang public;
- mọi section đều nằm trong card;
- quá nhiều badge;
- quá nhiều màu;
- ảnh stock bóng bẩy;
- ảnh AI-generated;
- layout lặp lại theo một template duy nhất.

### Quy tắc quan trọng

**Border + whitespace > shadow**  
**Typography + photography > decoration**  
**Editorial layout > card grid everywhere**  
**Clarity > decoration**

Không phải mọi nội dung đều phải được đóng trong card.

---

## 3. COLOR SYSTEM

### 3.1 Forest

```text
Forest 900  #17231C
Forest 800  #203027
Forest 700  #314B3A
Forest 600  #42604A
Forest 500  #68785E
```

Sử dụng cho navbar, CTA chính, heading quan trọng, active state, footer và trip workspace.

### 3.2 Earth / Sand

```text
Sand 500  #D9C8A9
Sand 300  #E9DFC9
Cream     #F5F1E8
```

Sử dụng cho page background, section background, highlight, planning areas và secondary surfaces.

### 3.3 Accent

```text
Terracotta  #C85C3D
```

Chỉ dùng để tạo điểm nhấn: CTA phụ, warning nhẹ, trạng thái cần chú ý và highlight quan trọng. Không dùng Terracotta làm màu chủ đạo.

### 3.4 Text

```text
Text Primary    #1F2933
Text Secondary  #667085
Text Muted      #98A2B3
Text On Dark    #F8FAF7
```

### 3.5 Status

```text
Success  #3F7D58
Warning  #B7791F
Danger   #B94A48
Info     #527A9E
```

Status color phải tiết chế và không được là cách duy nhất để truyền đạt trạng thái.

---

## 4. TYPOGRAPHY

### 4.1 Font

Ưu tiên **DM Sans**. Có thể dùng **Manrope**. Nếu project chỉ dùng một font, chọn DM Sans.

### 4.2 Type scale

| Token | Size | Line Height | Weight | Usage |
|---|---:|---:|---:|---|
| Display | 64px | 1.05 | 700 | Home hero |
| H1 | 48px | 1.10 | 700 | Page title |
| H2 | 36px | 1.20 | 700 | Section title |
| H3 | 24px | 1.30 | 650 | Subsection |
| H4 | 20px | 1.35 | 600 | Component heading |
| Body Large | 18px | 1.60 | 400 | Intro |
| Body | 16px | 1.55 | 400 | Main content |
| Small | 14px | 1.45 | 400 | Metadata |
| Caption | 12px | 1.40 | 400 | Supporting text |

### Typography rules

- Heading phải tạo hierarchy rõ.
- Không dùng quá nhiều font weight.
- Không viết toàn bộ heading bằng uppercase.
- Không dùng font quá futuristic.
- Body text phải dễ đọc trên mobile.
- Không dùng font size nhỏ hơn 12px cho nội dung thông thường.

---

## 5. SPACING SYSTEM

Sử dụng hệ 4px:

```text
4
8
12
16
20
24
32
40
48
64
80
96
120
```

Ưu tiên các khoảng cách 16, 24, 32, 48, 64, 80.

Không tạo spacing ngẫu nhiên như 17px, 23px, 27px nếu không có lý do rõ ràng.

---

## 6. LAYOUT & GRID

### Desktop

```text
Max width: 1280px
Grid: 12 columns
Column gap: 24px
Container horizontal padding: 32px
```

### Tablet

```text
8 columns
```

### Mobile

```text
4 columns
Horizontal padding: 16px
```

### General layout rule

Trang public nên ưu tiên large photography, editorial composition, typography, whitespace, image + text, asymmetric sections, horizontal separators, timeline và grid có chủ đích.

Không biến toàn bộ website thành dashboard.

---

## 7. BORDER RADIUS

```text
radius-sm    6px
radius-md    10px
radius-lg    16px
radius-xl    24px
radius-full  9999px
```

### Usage

- Button: 8–10px
- Input: 8px
- Card: 12–16px
- Hero image: 0–16px tùy layout
- Avatar: 50%

**Important:** Không sử dụng radius 24–32px cho mọi component.

---

## 8. SHADOW

Ưu tiên border và whitespace.

### Small

```css
0 1px 3px rgba(23, 35, 28, 0.06)
```

### Medium

```css
0 8px 24px rgba(23, 35, 28, 0.08)
```

### Large

```css
0 20px 50px rgba(23, 35, 28, 0.10)
```

Shadow chỉ được dùng khi thực sự giúp tạo hierarchy.

---

## 9. IMAGERY SYSTEM

### 9.1 Image subject

Ưu tiên hình ảnh thật: núi Việt Nam, rừng, trekking trail, camping, sunrise, sunset, campsite, backpack, hiking, campfire, nhóm bạn ngoài trời và thiên nhiên.

### 9.2 Image mood

Natural lighting, documentary feeling, authentic, slightly muted natural tones, adventurous và human.

### 9.3 Không sử dụng

- luxury resort;
- ảnh corporate stock;
- người mẫu tạo dáng quá mức;
- ảnh quá bóng bẩy;
- ảnh AI;
- ảnh có cảm giác giả.

### 9.4 Aspect ratio

| Context | Ratio |
|---|---|
| Hero | 16:7 |
| Location card | 4:3 |
| Trip card | 16:10 |
| Community article | 16:9 |
| Avatar | 1:1 |

### 9.5 Hero overlay

Có thể sử dụng overlay nhẹ để đảm bảo text dễ đọc:

```css
linear-gradient(
  rgba(23, 35, 28, 0.05),
  rgba(23, 35, 28, 0.75)
)
```

Overlay không được quá đậm đến mức làm mất ảnh.

---

## 10. NAVIGATION

### Desktop navbar

```text
Logo

Khám phá
Chuyến đi
Cộng đồng

                         Thông báo
                         Avatar
                         + Tạo chuyến đi
```

Height: **72px**.

Style: clean, không floating pill, không glassmorphism, border nhẹ hoặc background solid, active navigation rõ nhưng tinh tế.

### Mobile bottom navigation

```text
Khám phá
Chuyến đi
Tạo
Cộng đồng
Tôi
```

---

## 11. BUTTON SYSTEM

### Primary

```text
Background: Forest 900
Text: White
Height: 44px
Horizontal padding: 20px
Radius: 8px
```

Dùng cho CTA chính: Khám phá chuyến đi, Tạo chuyến đi, Gửi yêu cầu tham gia.

### Secondary

```text
Background: transparent
Border: 1px solid #D0D5CD
Text: Forest 900
```

### Accent

Dùng Terracotta rất hạn chế.

### Text button

Ví dụ: `Xem tất cả →`

### Button rules

- Mỗi màn hình nên có một primary action rõ.
- Không tạo quá nhiều primary button.
- Button text phải cụ thể.
- Không dùng icon nếu icon không giúp hiểu action.

---

## 12. FORM SYSTEM

### Input

```text
Height: 46px
Border: 1px solid #D7DDD6
Radius: 8px
```

### Focus

Border chuyển sang Forest 700. Có thể dùng focus ring nhẹ:

```css
box-shadow: 0 0 0 3px rgba(49, 75, 58, 0.12)
```

### Label

```text
14px
font-weight: 600
```

Không dùng placeholder thay cho label.

### Form rules

- Label phải rõ.
- Error message phải nằm gần field.
- Required field phải thể hiện rõ.
- Không dùng form quá dài nếu có thể chia step.
- Mobile phải dễ nhập.

---

## 13. CARD SYSTEM

Card là component hỗ trợ, không phải layout mặc định.

### Location Card

```text
Image
Location name
Region
Difficulty
Rating
```

### Trip Card

```text
Image
Trip title
Location
Date
Organizer
Members
Status
```

### Post Card

```text
Image
Category
Title
Author
Date
```

### Card rules

- Card radius 12–16px.
- Border nhẹ.
- Shadow rất nhẹ hoặc không shadow.
- Image phải đóng vai trò quan trọng.
- Không nhồi quá nhiều metadata.
- Không dùng card cho mọi section.

---

## 14. BADGE SYSTEM

Ví dụ: Dễ, Trung bình, Khó, Đang mở, Sắp đầy, Đã đủ, Đã hoàn thành.

Badge phải nhỏ, dễ đọc, màu nhẹ và có semantic meaning.

Không dùng gradient badge. Không lạm dụng badge.

---

## 15. ICON SYSTEM

Sử dụng **Lucide React**.

```text
stroke-width: 1.8
```

Icon phải có mục đích.

Không sử dụng icon 3D, icon nhiều màu, emoji trong production UI hoặc icon trang trí quá nhiều.

---

## 16. COMPONENT ARCHITECTURE

```text
src/
├── components/
│   ├── common/
│   │   ├── Button
│   │   ├── Input
│   │   ├── Select
│   │   ├── Modal
│   │   ├── Badge
│   │   ├── Avatar
│   │   ├── EmptyState
│   │   ├── Skeleton
│   │   └── Divider
│   │
│   ├── layout/
│   │   ├── Navbar
│   │   ├── Footer
│   │   ├── PageContainer
│   │   └── Section
│   │
│   ├── location/
│   │   ├── LocationCard
│   │   ├── LocationHero
│   │   ├── LocationStats
│   │   └── ReviewCard
│   │
│   ├── trip/
│   │   ├── TripCard
│   │   ├── TripHero
│   │   ├── TripMembers
│   │   ├── TripStatus
│   │   └── TripWorkspace
│   │
│   ├── planning/
│   │   ├── Timeline
│   │   ├── PackingList
│   │   ├── ExpenseList
│   │   └── Progress
│   │
│   └── community/
│       ├── PostCard
│       ├── PostHero
│       └── AuthorCard
```

### Reuse rule

Nếu hai màn hình có cùng pattern, tạo reusable component. Không copy/paste UI giữa các page.

---

## 17. CORE PRODUCT UX

Luồng trải nghiệm chính:

```text
Home
  ↓
Khám phá địa điểm
  ↓
Chi tiết địa điểm
  ↓
Chuyến đi liên quan
  ↓
Chi tiết chuyến đi
  ↓
Gửi yêu cầu tham gia
  ↓
Được chấp nhận
  ↓
Trip Workspace
  ↓
Lịch trình
  ↓
Vật dụng
  ↓
Chi phí
  ↓
Hoàn thành chuyến đi
  ↓
Đánh giá địa điểm
  ↓
Cộng đồng
```

Design phải hỗ trợ luồng này tự nhiên.

---

## 18. TRIP WORKSPACE DESIGN RULES

Trip Workspace là tính năng khác biệt quan trọng nhất của sản phẩm.

Không thiết kế nó thành corporate dashboard.

Nó phải giống:

> **Digital expedition notebook**

Navigation:

```text
Tổng quan
Lịch trình
Vật dụng
Chi phí
Thành viên
```

### Overview

Hiển thị progress lịch trình, progress vật dụng, số thành viên, upcoming activities và expense summary.

Không dùng KPI card khổng lồ.

### Schedule

Dùng **Vertical timeline**. Không dùng list card thông thường.

### Packing / Vật dụng

“Vật dụng” nghĩa là đồ vật có thể chuẩn bị và mang theo chuyến đi.

Ví dụ:

- Lều;
- Túi ngủ;
- Đèn pin;
- Áo mưa;
- Nước uống;
- Túi sơ cứu;
- Bếp dã ngoại.

Mỗi item:

```text
Checkbox
Tên vật dụng
Số lượng
Người phụ trách
Trạng thái chuẩn bị
```

Không biến Vật dụng thành generic task management.

### Expenses

Theo dõi:

```text
Khoản chi
Người thanh toán
Số tiền
Ngày
Loại chi phí
```

Không biến thành accounting dashboard.

---

## 19. COMMUNITY DESIGN RULES

Community không được giống Facebook.

Phong cách:

**Outdoor magazine + real user stories**

Ưu tiên featured story, large photography, editorial typography, categories và user experience.

Không ưu tiên infinite social feed, quá nhiều like/comment counter hoặc layout Facebook clone.

---

## 20. PROFILE DESIGN RULES

Profile giống:

> **Outdoor identity / travel journal**

Có cover photo, avatar, tên, bio, location, trips, posts và reviews.

Không thiết kế giống LinkedIn.

---

## 21. RESPONSIVE RULES

### Desktop

1280px trở lên; editorial layout; 12-column grid; ảnh lớn; navigation đầy đủ.

### Tablet

768–1279px; giảm số cột; giữ hierarchy; tránh overflow.

### Mobile

Dưới 768px; logical 4-column grid; padding 16px; bottom navigation; card có thể full-width; typography giảm hợp lý; CTA quan trọng có thể sticky; timeline và checklist phải dễ thao tác bằng ngón tay.

Không chỉ thu nhỏ desktop. Mobile phải được thiết kế lại theo interaction phù hợp.

---

## 22. ACCESSIBILITY

Bắt buộc:

- semantic HTML;
- readable contrast;
- visible focus state;
- form labels;
- alt text cho ảnh;
- keyboard navigation;
- button label rõ;
- status không chỉ dựa vào màu;
- touch target đủ lớn trên mobile.

---

## 23. MOTION

Animation phải tinh tế.

Ưu tiên fade, subtle slide, hover elevation và image scale rất nhẹ.

Không sử dụng excessive parallax, bouncing animation, flashy transitions hoặc animation liên tục.

Animation không được làm ảnh hưởng usability.

---

## 24. PAGE-SPECIFIC VISUAL PRIORITY

| Page | Priority |
|---|---|
| Home | Photography > Typography > CTA > Content |
| Explore Locations | Photography > Search > Filters > Discovery |
| Location Detail | Photography > Story > Related Trips > Reviews |
| Explore Trips | Trip imagery > Trip information > Join |
| Trip Detail | Trip identity > Information > Planning preview > Join |
| Create Trip | Clarity > Form usability > Preview |
| Trip Workspace | Utility > Hierarchy > Progress > Planning |
| Schedule | Timeline > Time > Activity |
| Packing | Checklist > Assignment > Preparation status |
| Expenses | Clarity > Total > Expense list |
| Community | Photography > Storytelling > Author |
| Profile | Identity > Trips > Posts > Reviews |

---

## 25. DESIGN QA CHECKLIST

### Visual

- [ ] Đúng màu Design System
- [ ] Đúng typography
- [ ] Spacing nhất quán
- [ ] Không quá nhiều card
- [ ] Không quá nhiều radius
- [ ] Không shadow nặng
- [ ] Không gradient thừa
- [ ] Ảnh outdoor chất lượng cao
- [ ] Hierarchy rõ

### UX

- [ ] Có một primary CTA rõ
- [ ] Navigation dễ hiểu
- [ ] Content dễ scan
- [ ] Empty state
- [ ] Loading state
- [ ] Error state
- [ ] Success state
- [ ] Form có label
- [ ] Mobile dễ thao tác

### Business

- [ ] Đúng nghiệp vụ Trekking & Dã ngoại
- [ ] Organizer là role theo từng chuyến đi
- [ ] Participant là role theo từng chuyến đi
- [ ] Không nhầm trip role với system role
- [ ] Vật dụng là packing/preparation items
- [ ] Chi phí là trip expenses
- [ ] Review dành cho địa điểm
- [ ] Report dành cho nội dung cần xử lý

### Anti-AI

- [ ] Không giống SaaS dashboard
- [ ] Không giống Facebook
- [ ] Không giống booking website
- [ ] Không dùng purple SaaS palette
- [ ] Không glassmorphism
- [ ] Không excessive rounded cards
- [ ] Không excessive icons
- [ ] Không decorative UI không cần thiết

---

## 26. MASTER AI INSTRUCTION

Khi AI/Antigravity thiết kế hoặc chỉnh sửa bất kỳ trang nào, luôn tuân thủ:

> **WILD / HUMAN / EARTH**

Priorities:

1. Business correctness
2. Usability
3. Visual hierarchy
4. Photography
5. Typography
6. Whitespace
7. Consistency
8. Decoration

Không được hy sinh business correctness để tạo UI đẹp.

Không tự ý thay đổi business logic, route, API contract, database concept, role model hoặc component architecture.

Nếu cần sáng tạo, chỉ sáng tạo ở composition, typography, spacing, imagery, interaction và visual hierarchy.

---

## 27. FINAL DESIGN PRINCIPLE

Website phải tạo cảm giác:

> “Đây là nơi những người thích Trekking tìm thấy nhau, tìm thấy một chuyến đi và cùng nhau chuẩn bị cho hành trình.”

Không phải:

> “Đây là một website được AI tạo ra từ template travel.”

Design success được đánh giá bằng:

**AUTHENTICITY + CLARITY + COMMUNITY + ADVENTURE + CONSISTENCY**
