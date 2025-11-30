/* ===============================================================
   1) TẠO DATABASE
================================================================ */
DROP DATABASE IF EXISTS QuanLyCuaHangSach;
CREATE DATABASE QuanLyCuaHangSach CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE QuanLyCuaHangSach;

/* ===============================================================
   2) TẠO CÁC BẢNG – SCHEMA ĐẦY ĐỦ
================================================================ */

CREATE TABLE LoaiSach (
    MaLoaiSach CHAR(10) PRIMARY KEY,
    TenLoaiSach VARCHAR(100) NOT NULL,
    GhiChu VARCHAR(255)
);

CREATE TABLE TacGia (
    MaTacGia CHAR(10) PRIMARY KEY,
    TenTacGia VARCHAR(100) NOT NULL,
    NgaySinh DATE,
    SDT VARCHAR(15),
    Email VARCHAR(100),
    DiaChi VARCHAR(255)
);

CREATE TABLE NhaXuatBan (
    MaNXB CHAR(10) PRIMARY KEY,
    TenNXB VARCHAR(100) NOT NULL,
    DiaChi VARCHAR(255),
    SDT VARCHAR(15),
    Email VARCHAR(100)
);

CREATE TABLE Kho (
    MaKho CHAR(10) PRIMARY KEY,
    TenKho VARCHAR(100) NOT NULL,
    DiaChi VARCHAR(255)
);

CREATE TABLE Sach (
    MaSach CHAR(10) PRIMARY KEY,
    TenSach VARCHAR(200) NOT NULL,
    NamXB INT,
    GiaNhap DECIMAL(10,2),
    Gia DECIMAL(10,2),
    MaTacGia CHAR(10),
    MaLoaiSach CHAR(10),
    MaNXB CHAR(10),
    MaKho CHAR(10),
    HinhAnh VARCHAR(255),
    FOREIGN KEY (MaTacGia) REFERENCES TacGia(MaTacGia),
    FOREIGN KEY (MaLoaiSach) REFERENCES LoaiSach(MaLoaiSach),
    FOREIGN KEY (MaNXB) REFERENCES NhaXuatBan(MaNXB),
    FOREIGN KEY (MaKho) REFERENCES Kho(MaKho)
);

CREATE TABLE NhanVien (
    MaNV CHAR(10) PRIMARY KEY,
    TenNV VARCHAR(100) NOT NULL,
    DiaChi VARCHAR(255),
    SDT VARCHAR(15),
    Email VARCHAR(100),
    ChucVu VARCHAR(100)
);

CREATE TABLE KhachHang (
    MaKH CHAR(10) PRIMARY KEY,
    TenKH VARCHAR(100) NOT NULL,
    DiaChi VARCHAR(255),
    SDT VARCHAR(15),
    Email VARCHAR(100)
);

CREATE TABLE NhaCungCap (
    MaNCC CHAR(10) PRIMARY KEY,
    TenNCC VARCHAR(100) NOT NULL,
    DiaChi VARCHAR(255),
    SDT VARCHAR(15),
    Email VARCHAR(100)
);

CREATE TABLE LoaiSPVPP (
    MaLoaiSP CHAR(10) PRIMARY KEY,
    TenLoaiSP VARCHAR(100)
);

CREATE TABLE SanPhamVPP (
    MaSP CHAR(10) PRIMARY KEY,
    TenSP VARCHAR(200) NOT NULL,
    GiaNhap DECIMAL(10,2),
    GiaBan DECIMAL(10,2),
    MaKho CHAR(10),
    MaNCC CHAR(10),
    MaLoaiSP CHAR(10),
    HinhAnh VARCHAR(255),
    FOREIGN KEY (MaKho) REFERENCES Kho(MaKho),
    FOREIGN KEY (MaNCC) REFERENCES NhaCungCap(MaNCC),
    FOREIGN KEY (MaLoaiSP) REFERENCES LoaiSPVPP(MaLoaiSP)
);

CREATE TABLE DonHang (
    MaDonHang CHAR(10) PRIMARY KEY,
    NgayDat DATE NOT NULL,
    NgayGiao DATE,
    NoiGiao VARCHAR(255),
    LoaiDonHang ENUM('BanSach', 'BanVPP', 'ThueSach') NOT NULL,
    TongTien DECIMAL(12,2),
    MaNV CHAR(10),
    MaKH CHAR(10),
    FOREIGN KEY (MaNV) REFERENCES NhanVien(MaNV),
    FOREIGN KEY (MaKH) REFERENCES KhachHang(MaKH)
);

CREATE TABLE ChiTietBanSach (
    MaDonHang CHAR(10),
    MaSach CHAR(10),
    SoLuong INT CHECK (SoLuong > 0),
    DonGia DECIMAL(10,2),
    PRIMARY KEY (MaDonHang, MaSach),
    FOREIGN KEY (MaDonHang) REFERENCES DonHang(MaDonHang),
    FOREIGN KEY (MaSach) REFERENCES Sach(MaSach)
);

CREATE TABLE ChiTietBanVPP (
    MaDonHang CHAR(10),
    MaSP CHAR(10),
    SoLuong INT CHECK (SoLuong > 0),
    DonGia DECIMAL(10,2),
    PRIMARY KEY (MaDonHang, MaSP),
    FOREIGN KEY (MaDonHang) REFERENCES DonHang(MaDonHang),
    FOREIGN KEY (MaSP) REFERENCES SanPhamVPP(MaSP)
);

CREATE TABLE ChiTietThueSach (
    MaDonHang CHAR(10),
    MaSach CHAR(10),
    DonGiaThue DECIMAL(10,2),
    NgayThue DATE,
    NgayHenTra DATE,
    NgayTraThucTe DATE,
    PRIMARY KEY (MaDonHang, MaSach),
    FOREIGN KEY (MaDonHang) REFERENCES DonHang(MaDonHang),
    FOREIGN KEY (MaSach) REFERENCES Sach(MaSach)
);

/* ❗ FIX LỖI: Bỏ FOREIGN KEY user_id vì không có bảng users */
CREATE TABLE rentals (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    rent_date DATE,
    return_date DATE,
    actual_return_date DATE,
    total_price DOUBLE,
    user_id BIGINT,
    product_id CHAR(10),
    FOREIGN KEY (product_id) REFERENCES Sach(MaSach)
);

/* ===============================================================
   3) BẢNG PURCHASED – LƯU SẢN PHẨM ĐÃ THANH TOÁN CỦA USER
================================================================ */
CREATE TABLE Purchased (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT,
    product_id CHAR(10),
    product_type ENUM('Sach', 'VPP'),
    quantity INT DEFAULT 1,
    price DECIMAL(10,2),
    purchased_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

/* ===============================================================
   4) DỮ LIỆU MẪU – FULL CHUẨN
================================================================ */

INSERT INTO LoaiSach VALUES
('LS01','Tâm lý học','Sách nghiên cứu hành vi con người'),
('LS02','Kinh tế','Sách về tài chính, quản trị'),
('LS03','Văn học','Tiểu thuyết và truyện ngắn'),
('LS04','Giáo dục','Sách giáo khoa và giáo trình'),
('LS05','Khoa học','Kiến thức khoa học phổ thông'),
('LS06','Công nghệ','Sách lập trình, IT'),
('LS07','Lịch sử','Sự kiện và nhân vật lịch sử'),
('LS08','Triết học','Tư tưởng và đạo lý sống'),
('LS09','Ngoại ngữ','Sách học tiếng Anh, Nhật, Trung'),
('LS10','Thiếu nhi','Truyện tranh và truyện cổ tích');

INSERT INTO TacGia VALUES
('TG01','Daniel Kahneman','1934-03-05','0123456789','kahneman@gmail.com','New York, USA'),
('TG02','Yuval Noah Harari','1976-02-24','0981112222','yuval@jeru.org','Jerusalem, Israel'),
('TG03','Stephen Hawking','1942-01-08','0978333444','hawking@cam.ac.uk','Cambridge, UK'),
('TG04','Dale Carnegie','1888-11-24','0934567890','carnegie@us.com','Missouri, USA'),
('TG05','Napoleon Hill','1883-10-26','0912345678','hill@success.com','Virginia, USA'),
('TG06','Nguyễn Nhật Ánh','1955-05-07','0909123456','anha@gmail.com','TP. Hồ Chí Minh'),
('TG07','Trần Đăng Khoa','1958-04-26','0932112222','khoa@vn.vn','Hải Dương'),
('TG08','Adam Grant','1981-08-13','0945667788','grant@wharton.edu','Philadelphia, USA'),
('TG09','Haruki Murakami','1949-01-12','0988112233','mura@jp.jp','Tokyo, Japan'),
('TG10','Bùi Giáng','1926-12-17','0977334455','buigiang@vn.vn','Quảng Nam');

INSERT INTO NhaXuatBan VALUES
('NXB01','NXB Tri Thức','Hà Nội','024111222','trithuc@nxb.vn'),
('NXB02','NXB Kim Đồng','Hà Nội','024223344','kimdong@nxb.vn'),
('NXB03','NXB Trẻ','TP.HCM','028223344','nxbtre@vn.vn'),
('NXB04','NXB Lao Động','Hà Nội','024334455','laodong@nxb.vn'),
('NXB05','NXB Chính Trị Quốc Gia','Hà Nội','024556677','chinhtri@nxb.vn'),
('NXB06','NXB Giáo Dục','Đà Nẵng','0236223344','giaoduc@nxb.vn'),
('NXB07','NXB Văn Học','TP.HCM','028667788','vanhoc@nxb.vn'),
('NXB08','NXB Tổng Hợp','Cần Thơ','0292223344','tonghop@ct.vn'),
('NXB09','NXB Khoa Học','Huế','0234334455','khoahoc@nxb.vn'),
('NXB10','NXB Công Nghệ','Hà Nội','024778899','congnghe@nxb.vn');

INSERT INTO NhaCungCap VALUES
('NCC01','NCC VPP Đông Á','Hà Nội','0901234567','dongavn@vpp.com'),
('NCC02','NCC Giấy Hưng Phát','TP.HCM','0912345678','hungphat@vpp.com'),
('NCC03','NCC Bút BIC','Đà Nẵng','0987654321','bicvn@vpp.com');

INSERT INTO Kho VALUES
('K01','Kho Trung Tâm','Số 12, Trần Duy Hưng, Hà Nội'),
('K02','Kho Hà Nội','Số 23 Nguyễn Trãi, Hà Nội'),
('K03','Kho TP.HCM','120 Pasteur, TP.HCM'),
('K04','Kho Đà Nẵng','45 Nguyễn Văn Linh, Đà Nẵng'),
('K05','Kho Cần Thơ','101 CMT8, Cần Thơ'),
('K06','Kho Hải Phòng','77 Lê Lợi, Hải Phòng'),
('K07','Kho Thanh Hóa','56 Trần Phú, Thanh Hóa'),
('K08','Kho Nghệ An','98 Lê Hồng Phong, Nghệ An'),
('K09','Kho Bình Dương','230 Đại lộ Bình Dương'),
('K10','Kho Đà Lạt','88 Trần Phú, Đà Lạt');

INSERT INTO Sach VALUES
('S01','Tư duy nhanh và chậm',2015,120000,150000,'TG01','LS01','NXB01','K01','anh2.jpg'),
('S02','21 bài học cho thế kỷ 21',2018,150000,180000,'TG02','LS02','NXB02','K02','anh3.jpg'),
('S03','Lược sử thời gian',2010,130000,160000,'TG03','LS05','NXB09','K03','anh4.jpg'),
('S04','Đắc nhân tâm',2008,100000,130000,'TG04','LS01','NXB04','K04','anh5.jpg'),
('S05','Think Again',2020,140000,175000,'TG08','LS06','NXB10','K05','anh6.jpg'),
('S06','Thói quen nguyên tử',2021,180000,210000,'TG05','LS02','NXB05','K06','anh7.jpg'),
('S07','Tôi thấy hoa vàng trên cỏ xanh',2013,90000,120000,'TG06','LS03','NXB03','K07','anh8.jpg'),
('S08','Tuổi thơ dữ dội',1989,80000,110000,'TG07','LS03','NXB07','K08','anh9.jpg'),
('S09','Kafka bên bờ biển',2016,160000,190000,'TG09','LS03','NXB07','K09','anh10.jpg'),
('S10','Tư tưởng Phật học',2011,95000,125000,'TG10','LS08','NXB09','K10','anh11.jpg');

INSERT INTO LoaiSPVPP VALUES
('LSP01','Giấy'),
('LSP02','Bút viết'),
('LSP03','Sổ & Tập'),
('LSP04','Dụng cụ văn phòng'),
('LSP05','Màu vẽ');

INSERT INTO SanPhamVPP VALUES
('SP01','Giấy A4 Double A 70gsm',50000,65000,'K01','NCC02','LSP01','vpp1.jpg'),
('SP02','Bút bi Thiên Long 0.5mm',2000,3500,'K02','NCC03','LSP02','vpp2.jpg'),
('SP03','Sổ tay lò xo A5',15000,25000,'K03','NCC01','LSP03','vpp3.jpg'),
('SP04','Băng keo trong',8000,12000,'K04','NCC01','LSP04','vpp4.jpg'),
('SP05','Bộ màu sáp 12 màu',25000,35000,'K05','NCC02','LSP05','vpp5.jpg'),
('SP06','Tập học sinh 100 trang',6000,10000,'K01','NCC03','LSP03','vpp6.jpg'),
('SP07','Bút chì gỗ 2B',3000,5000,'K02','NCC01','LSP02','vpp7.jpg'),
('SP08','Ghim kẹp bướm',10000,15000,'K03','NCC02','LSP04','vpp8.jpg'),
('SP09','Giấy note vàng 3x3',5000,8000,'K04','NCC03','LSP01','vpp9.jpg'),
('SP10','Thước kẻ 20cm',4000,6500,'K05','NCC01','LSP04','vpp10.jpg');

INSERT INTO NhanVien VALUES
('NV01','Nguyễn Minh An','Hà Nội','0988777666','an@gmail.com','Thu ngân'),
('NV02','Trần Văn Bình','Đà Nẵng','0909888777','binh@shop.vn','Quản lý'),
('NV03','Phạm Thị Cúc','Hải Phòng','0912999333','cuc@shop.vn','Bán hàng'),
('NV04','Lê Hoàng Dũng','Cần Thơ','0988111222','dung@shop.vn','Bán hàng'),
('NV05','Đỗ Thị Hương','Huế','0977665544','huong@shop.vn','Thủ kho'),
('NV06','Trịnh Quang Nam','TP.HCM','0939888111','nam@shop.vn','Kế toán'),
('NV07','Lưu Kim Oanh','Hà Nội','0977555333','oanh@shop.vn','Bán hàng'),
('NV08','Hoàng Anh Phương','Đà Lạt','0944667788','phuong@shop.vn','Thủ kho'),
('NV09','Lý Đức Thắng','Nghệ An','0988884444','thang@shop.vn','Bán hàng'),
('NV10','Trần Thị Xuân','Thanh Hóa','0909001122','xuan@shop.vn','Kế toán');

INSERT INTO KhachHang VALUES
('KH01','Trần Thị Hoa','Hà Nội','0978333222','hoa@gmail.com'),
('KH02','Phạm Văn Minh','Đà Nẵng','0989111222','minh@gmail.com'),
('KH03','Nguyễn Thị Dung','Huế','0912333444','dung@gmail.com'),
('KH04','Hoàng Anh Tuấn','Cần Thơ','0909888777','tuan@gmail.com'),
('KH05','Lê Quỳnh Như','TP.HCM','0933222111','nhu@gmail.com'),
('KH06','Ngô Thanh Tùng','Hải Phòng','0944555666','tung@gmail.com'),
('KH07','Đặng Thu Trang','Thanh Hóa','0977999000','trang@gmail.com'),
('KH08','Võ Minh Đức','Nghệ An','0988222333','duc@gmail.com'),
('KH09','Bùi Kim Yến','Đà Lạt','0911002200','yen@gmail.com'),
('KH10','Trịnh Quốc Huy','Hà Nội','0922334455','huy@gmail.com');

INSERT INTO DonHang VALUES
('DH01','2025-11-01','2025-11-03','Hà Nội','BanSach',150000,'NV01','KH01'),
('DH02','2025-11-02','2025-11-04','Đà Nẵng','BanSach',360000,'NV02','KH02'),
('DH03','2025-11-03','2025-11-05','Huế','BanVPP',275000,'NV03','KH03'),
('DH04','2025-11-04','2025-11-05','Cần Thơ','BanSach',210000,'NV04','KH04'),
('DH05','2025-11-05','2025-11-06','TP.HCM','ThueSach',60000,'NV05','KH05'),
('DH06','2025-11-06','2025-11-08','Hải Phòng','BanVPP',330000,'NV06','KH06'),
('DH07','2025-11-07','2025-11-09','Thanh Hóa','BanSach',280000,'NV07','KH07'),
('DH08','2025-11-08','2025-11-10','Nghệ An','ThueSach',45000,'NV08','KH08'),
('DH09','2025-11-09','2025-11-11','Đà Lạt','BanVPP',500000,'NV09','KH09'),
('DH10','2025-11-10','2025-11-12','Hà Nội','BanSach',400000,'NV10','KH10');

INSERT INTO ChiTietBanSach VALUES
('DH01','S01',1,150000),
('DH02','S02',2,180000),
('DH03','S04',1,130000),
('DH04','S07',2,120000),
('DH05','S03',1,160000),
('DH06','S06',1,210000),
('DH07','S08',2,110000),
('DH08','S05',1,175000),
('DH09','S09',1,190000),
('DH10','S10',2,125000);

INSERT INTO ChiTietThueSach VALUES
('DH05','S01',20000,'2025-11-05','2025-11-12','2025-11-11'),
('DH08','S02',25000,'2025-11-08','2025-11-15','2025-11-14'),
('DH05','S04',15000,'2025-11-05','2025-11-10','2025-11-09'),
('DH08','S03',20000,'2025-11-08','2025-11-13',NULL),
('DH05','S06',30000,'2025-11-05','2025-11-12',NULL),
('DH08','S08',12000,'2025-11-08','2025-11-13',NULL),
('DH05','S07',18000,'2025-11-05','2025-11-09','2025-11-09'),
('DH08','S10',25000,'2025-11-08','2025-11-14',NULL),
('DH05','S09',22000,'2025-11-05','2025-11-11','2025-11-10'),
('DH08','S05',20000,'2025-11-08','2025-11-13',NULL);

INSERT INTO ChiTietBanVPP VALUES
('DH03','SP01',1,65000),
('DH03','SP03',4,25000),
('DH03','SP07',22,5000),
('DH06','SP02',30,3500),
('DH06','SP04',5,12000),
('DH06','SP06',15,10000),
('DH06','SP10',2,6500);

/* ===============================================================
   5) CÁC TRUY VẤN QUAN TRỌNG
================================================================ */

-- 1. Lấy tất cả sách
SELECT * FROM Sach ORDER BY MaSach;

-- 2. Lấy tất cả VPP
SELECT * FROM SanPhamVPP ORDER BY MaSP;

-- 3. Lấy chi tiết sách
SELECT s.*, tg.TenTacGia, nxb.TenNXB, ls.TenLoaiSach
FROM Sach s
LEFT JOIN TacGia tg ON s.MaTacGia = tg.MaTacGia
LEFT JOIN NhaXuatBan nxb ON s.MaNXB = nxb.MaNXB
LEFT JOIN LoaiSach ls ON s.MaLoaiSach = ls.MaLoaiSach
WHERE s.MaSach='S01';

-- 4. Lấy chi tiết VPP
SELECT v.*, lsp.TenLoaiSP, ncc.TenNCC
FROM SanPhamVPP v
LEFT JOIN LoaiSPVPP lsp ON v.MaLoaiSP=lsp.MaLoaiSP
LEFT JOIN NhaCungCap ncc ON v.MaNCC=ncc.MaNCC
WHERE v.MaSP='SP01';

-- 5. Lấy 8 sách + 2 VPP
(SELECT 'Sach' AS type, MaSach AS id, TenSach AS name, Gia AS price, HinhAnh
 FROM Sach LIMIT 8)
UNION ALL
(SELECT 'VPP' AS type, MaSP AS id, TenSP AS name, GiaBan AS price, HinhAnh
 FROM SanPhamVPP LIMIT 2);

-- 6. Tìm tất cả (Sách + VPP)
(SELECT 'Sach' AS type, MaSach AS id, TenSach AS name, Gia AS price, HinhAnh FROM Sach)
UNION ALL
(SELECT 'VPP' AS type, MaSP AS id, TenSP AS name, GiaBan AS price, HinhAnh FROM SanPhamVPP);

-- 7. Tìm sách theo từ khóa
SELECT * FROM Sach WHERE TenSach LIKE '%từ khóa%';

-- 8. Tìm VPP theo từ khóa
SELECT * FROM SanPhamVPP WHERE TenSP LIKE '%từ khóa%';

COMMIT;
