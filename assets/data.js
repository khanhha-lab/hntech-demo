/* Dữ liệu sản phẩm lấy từ giakehntech.com (22/12/2026). Tên đã chuẩn hóa viết hoa chữ đầu (#21),
   SP trùng tên được thêm thông số để phân biệt (#22), giá nhập thử 9.999 / 9.999.999 chuyển "Liên hệ báo giá" (#48). */
const CDN = "https://bizweb.dktcdn.net/thumb/large/100/533/026/products/";
const IMG = f => CDN + f;
const THEME = "https://bizweb.dktcdn.net/100/533/026/themes/975907/assets/";
const FILES = "https://bizweb.dktcdn.net/100/533/026/files/";
const ART = "https://bizweb.dktcdn.net/100/533/026/articles/";
const HOTLINE = "0856 006 666", TEL = "tel:0856006666", ZALO = "https://zalo.me/0856006666", MAIL = "mailto:giakehntech@gmail.com";

// [tên, ảnh, giá bán, giá gốc (chỉ khi có ưu đãi thật), thông số ngắn]
const P = {
 hn: [
  ["Kệ tay đỡ Cantilever", "b1a9629e-d17a-43bb-ab1a-8ee9e6e55e28.jpg", 0, 0, "Hàng dài, ống thép, gỗ tấm"],
  ["Kệ Selective 3 tầng", "59a22e8d-6d0d-4dfd-b48f-f26e5d4357c8.jpg", 2800000, 3500000, "Tải 1.000–3.000 kg/tầng"],
  ["Kệ hạng nặng 2 tầng", "121ccee6-0030-48d9-89b7-9db6f1422193.jpg", 2800000, 3500000, "Tải 1.000–2.000 kg/tầng"],
  ["Kệ Selective 4 tầng", "373e1056-4fb0-4008-a961-e8f7b801fdd4.jpg", 3800000, 4500000, "Tải 1.000–3.000 kg/tầng"],
  ["Kệ Double Deep", "20018ec3-d1f0-4846-9902-ebe5ae6beb2a.jpg", 2800000, 5000000, "Pallet 2 lớp sâu"],
  ["Kệ Drive-in", "ed1f7040-3b25-487e-af4a-76c369712dca.png", 4500000, 6000000, "Kho mật độ cao"],
  ["Kệ Selective 2 tầng – tải 1.500 kg", "z5568485817243-eac656afc52aaa0d702a9753cb16f505.jpg", 2800000, 3500000, "Tải 1.500 kg/tầng"],
  ["Kệ hạng nặng 3 tầng", "z4773590581805-020-8f7e6692d821bd120c61ccc59a771497-d84354a1-bef7-4839-801a-fca26803cbb1.jpg", 4000000, 5000000, "Tải 1.000–2.000 kg/tầng"],
 ],
 tt: [
  ["Kệ trung tải 5 tầng – D2m × R60", "b81637d7-e333-4a15-8600-f0b9ec404926.jpg", 2500000, 2650000, "300 kg/tầng · Cao 2m"],
  ["Kệ trung tải khung cột 3 chân", "9728429a-471b-483b-bb37-58b5bf188e01.jpg", 4000000, 4500000, "300–500 kg/tầng"],
  ["Kệ trung tải 5 tầng – D1m5 × R50", "98c257bc-5023-4e8e-83d7-8f6932537887.jpg", 2300000, 2500000, "300 kg/tầng · Cao 2m"],
  ["Kệ trung tải 3 tầng – D2m × R60 × C1m2", "5e5a9043-cd2b-4c9b-b97e-dea6082260ff.jpg", 1750000, 1950000, "300 kg/tầng"],
  ["Kệ trung tải 4 tầng – D2m × R50", "488966913-1064853425664713-6022431167111514243-n.jpg", 2000000, 2200000, "300 kg/tầng · Cao 2m"],
  ["Kệ trung tải 4 tầng – D1m2 × R50", "z6475211281498-eb1a3f9f189f9a2e1db1df545db50086.jpg", 1650000, 1800000, "300 kg/tầng · Cao 2m"],
  ["Kệ trung tải 4 tầng – D2m × R60", "485065540-122169823340331771-1140197495164892838-n.jpg", 2150000, 2300000, "300 kg/tầng · Cao 2m"],
  ["Kệ trung tải 4 tầng – D1m5 × R50 × C2m", "z6475211266504-06702989beee67b4086063cd4e6f9bdd.jpg", 1750000, 1880000, "300 kg/tầng"],
  ["Kệ trung tải 3 tầng – D1m5 × R50", "z5274492407588-c10dfb2cd2e4bf07aee5819b9d4fe08a.jpg", 1500000, 1850000, "300 kg/tầng"],
  ["Kệ trung tải 3 tầng – D1m5 × R60", "z5274519662365-33c7b0a94d3186b5cc41e7beed3c1b8d.jpg", 1650000, 1980000, "300 kg/tầng"],
  ["Kệ trung tải 4 tầng – D1m5 × R60", "335997458-146668821360832-4822486415428220220-n.jpg", 1850000, 2300000, "300 kg/tầng"],
  ["Kệ trung tải D1m5 × R70", "z4773590581805-015-660b2381656b5c6006e9a1a6d16121a7-a8785092-87ab-41df-af53-56be8c88290a.jpg", 0, 0, "300–500 kg/tầng"],
 ],
 st: [
  ["Kệ siêu thị 3 tầng móc treo", "8b92f94a2cb7497d9dc7e04228d7f90527f6965d.jpg", 1850000, 2200000, "Treo phụ kiện, hàng nhỏ"],
  ["Kệ siêu thị đơn 5 tầng", "337690429-760643632351190-936043042383094691-n.jpg", 980000, 1050000, "Áp tường · Cao 1m8"],
  ["Kệ siêu thị đôi cao 1m5 – D1m2", "z4773635126509-023-52dde626416f1d7d242b5740deaf56fa-5627f702-8e1f-49b6-9b05-e02c83886f12.jpg", 1250000, 1390000, "Đặt giữa lối đi"],
  ["Kệ siêu thị đơn 3 tầng cao 1m2 – D1m2", "z4773635126509-018-3e0f586627168a4d4b460649b7234d4a-a7f8c5fd-ef33-403a-990f-73c1b7d48d06.jpg", 720000, 0, "Áp tường"],
  ["Kệ siêu thị đôi cao 1m5 – D90 + đầu đốc", "z4773635126509-017-6aa674205bc8aeef7ae592f86a5e9826-49db7bc4-ad29-4ff8-932e-88bee8e1be31.jpg", 0, 0, "Kèm kệ đầu đốc"],
  ["Kệ siêu thị đôi cao 1m5 – D1m2, 4 sàn", "z4773635126509-015-b173fa2d247b96e9727c9ad75ef88f8a-2a28d48b-0141-42a1-b279-460f2d060e2e.jpg", 0, 0, "Đặt giữa lối đi"],
  ["Kệ siêu thị đơn cao 1m8 – D1m2, 5 sàn", "z4773635126509-013-2acf91ddac741eb99f625b2dee6da109-423aee0b-276e-4280-ba53-ee05efc4e4c9.jpg", 980000, 1020000, "Áp tường"],
  ["Kệ siêu thị đơn cao 1m8 – D1m2, 4 sàn", "z4773635126509-011-f19fd1cbd37fb22d0bbdf07371e12bda-c5c7da22-1da8-4d93-ab11-024997926b51.jpg", 0, 0, "Áp tường"],
 ],
 vl: [
  ["Kệ V lỗ 3 tầng – D60 × R30", "fdb400ff-cdf6-48b1-9f23-0b748cca935e.jpg", 350000, 450000, "100–150 kg/tầng"],
  ["Kệ V lỗ 6 tầng – D1m × R40", "6df9a105-bbc5-45d5-9b81-e718a2dce3f9.jpg", 780000, 850000, "100–150 kg/tầng"],
  ["Kệ V lỗ 5 tầng – C2m × D1m × R30", "adb85cfc-796d-4779-a8fd-69031464ce69.jpg", 600000, 650000, "100–150 kg/tầng"],
  ["Kệ V lỗ 4 tầng – D1m5 × R50", "2bc4e6ea-b387-462b-9c2d-ab0d961ce81a.jpg", 820000, 950000, "150–200 kg/tầng"],
  ["Kệ V lỗ 4 tầng – D1m × R50", "23a7bfe9-62bb-4240-81bc-7069b5a00c6a.jpg", 680000, 750000, "100–150 kg/tầng"],
  ["Kệ V lỗ 4 tầng – D1m × R60", "00aee688-015a-4937-8e45-b7e4b21145c8.jpg", 800000, 900000, "100–150 kg/tầng"],
  ["Kệ V lỗ 4 tầng – D1m2 × R50", "a9d69b22-ac50-4b0f-8640-8a2f8097c871.jpg", 760000, 800000, "150 kg/tầng"],
  ["Kệ V lỗ khung V", "z4773550035068-004-13e0dedf0c5779ae93e04bc569d7b7d1.jpg", 0, 0, "Theo kích thước yêu cầu"],
 ],
};
const CATS = [
  ["Kệ hạng nặng", "hn", "59a22e8d-6d0d-4dfd-b48f-f26e5d4357c8.jpg", "Tải 1–3 tấn/tầng"],
  ["Kệ trung tải", "tt", "b81637d7-e333-4a15-8600-f0b9ec404926.jpg", "Tải 300–500 kg/tầng"],
  ["Kệ siêu thị", "st", "8b92f94a2cb7497d9dc7e04228d7f90527f6965d.jpg", "Cửa hàng, siêu thị mini"],
  ["Kệ V lỗ", "vl", "2bc4e6ea-b387-462b-9c2d-ab0d961ce81a.jpg", "Tải 100–200 kg/tầng"],
  ["Kệ V gài", "vl", "6df9a105-bbc5-45d5-9b81-e718a2dce3f9.jpg", "Lắp nhanh, không ốc vít"],
];
const POSTS = [
  ["Kệ sắt V lỗ chịu tải bao nhiêu kg? Bảng tải trọng chi tiết", "ke-sat-v-lo-chiu-tai-bao-nhieu.jpg", "03/12/2026", "Kệ sắt V lỗ chịu tải bao nhiêu kg là câu hỏi được nhiều doanh nghiệp, gia đình quan tâm khi chọn kệ cho kho."],
  ["Kích thước kệ V lỗ tiêu chuẩn và cách lựa chọn phù hợp", "kich-thuoc-ke-v-lo.jpg", "03/12/2026", "Kích thước kệ V lỗ với nhiều lựa chọn về chiều dài, chiều rộng, chiều cao và số tầng."],
  ["Kích thước kệ trung tải tiêu chuẩn và cách lựa chọn phù hợp", "kich-thuoc-ke-trung-tai.jpg", "03/12/2026", "Bảng kích thước kệ trung tải phổ biến, công thức tính dài – rộng – cao từ thực tế hàng hóa."],
  ["Hướng dẫn cách lắp kệ trung tải nhanh chóng, đúng kỹ thuật", "cach-lap-ke-trung-tai.jpg", "01/12/2026", "Cách lắp kệ trung tải đúng kỹ thuật giúp hệ thống giá kệ vận hành ổn định, an toàn."],
  ["Kệ Cantilever HNTECH – Giải pháp lưu trữ hàng dài, hàng cồng kềnh", "ke-cantilever-hntech.jpg", "28/11/2026", "Kệ tay đỡ Cantilever dành cho ống thép, gỗ tấm, thanh nhôm và hàng hóa có chiều dài lớn."],
  ["11+ Cách sắp xếp kho hàng an toàn, hiệu quả", "cach-sap-xep-ke-kho-hang.jpg", "25/11/2026", "Những nguyên tắc bố trí kệ, lối đi và phân khu hàng hóa giúp kho gọn, xuất nhập nhanh."],
];
