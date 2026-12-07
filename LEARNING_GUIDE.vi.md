# CS Atlas · Cẩm nang học tập

[English](LEARNING_GUIDE.md) · [Tiếng Việt](LEARNING_GUIDE.vi.md)

CS là Computer Science (khoa học máy tính). IT là Information Technology (công nghệ thông tin, viết tắt tiếng Việt là CNTT). M01–M10 là mã của mười module. API là Application Programming Interface, giao diện để chương trình gọi chức năng của nhau. OSSU là Open Source Society University, dự án tổng hợp học liệu mở.

Mở `index.html` để chọn lộ trình và lưu tiến độ trong trình duyệt.

**Người mới.** Học M01–M09 rồi thử một nhánh ở M10. Xây chương trình quản lý công việc từ dòng lệnh, thêm lưu trữ, API, kiểm thử rồi triển khai. Cuối lộ trình, hãy lần theo một yêu cầu từ trình duyệt qua mạng đến tiến trình, cơ sở dữ liệu và thiết bị lưu trữ.

**Tự học chuyên sâu.** Làm bài đánh giá trước. Nếu bạn tái tạo được kết quả, giải thích quyết định và dạy lại với ví dụ mới, chọn “Đã thành thạo”. Nếu còn thiếu một phần, chọn “Cần ôn tập” và làm bài tương ứng. Có thể dùng C++, Java hoặc Python cho phần phân tích. Số giờ là ước tính cho toàn module.

**Chu trình học**

1. **Nhớ lại.** Trả lời quiz từ trí nhớ.
2. **Hiểu.** Vẽ mô hình theo ghi chú và dự đoán kết quả.
3. **Thực hiện.** Làm bài, lưu đầu vào, lệnh và đầu ra.
4. **Giải thích.** Dùng mô hình giải thích một kết quả bất ngờ.
5. **Dạy lại.** Hướng dẫn một người mới thực hành rồi đổi đầu vào để kiểm tra khả năng vận dụng.

Tra các môn theo chuyên ngành trong [chương trình khoa học máy tính OSSU](https://cs.ossu.dev/).

## Bản đồ tiên quyết

Mũi tên đi từ module tiên quyết sang module sử dụng kiến thức đó. Có thể học song song các nhánh đã đủ điều kiện. Thời lượng M10 tính cho một nhánh.

**Nền tảng**

- M01 Máy tính và thông tin · Bắt đầu tại đây
- M02 Tư duy và lập trình · M01 Máy tính và thông tin
- M03 Toán cho khoa học máy tính · M02 Tư duy và lập trình

**Cốt lõi**

- M04 Cấu trúc dữ liệu và giải thuật · M02 Tư duy và lập trình, M03 Toán cho khoa học máy tính
- M05 Kiến trúc và hệ điều hành · M01 Máy tính và thông tin, M02 Tư duy và lập trình
- M06 Mạng máy tính và Internet · M05 Kiến trúc và hệ điều hành
- M07 Cơ sở dữ liệu · M04 Cấu trúc dữ liệu và giải thuật

**Ứng dụng**

- M08 Kỹ nghệ phần mềm · M06 Mạng máy tính và Internet, M07 Cơ sở dữ liệu
- M09 Hạ tầng và đám mây · M05 Kiến trúc và hệ điều hành, M06 Mạng máy tính và Internet, M08 Kỹ nghệ phần mềm

**Chuyên sâu**

- M10 Chọn hướng chuyên sâu · M04 Cấu trúc dữ liệu và giải thuật

## M01 · Nền tảng máy tính

Nền tảng · Nhập môn · Người mới 10 giờ · Tự học 4 giờ

### Mục tiêu học tập

Theo dấu một bức ảnh từ ổ đĩa vào RAM (Random Access Memory — bộ nhớ tạm chứa dữ liệu chương trình đang dùng), qua CPU (Central Processing Unit — bộ xử lý trung tâm thực thi lệnh) rồi trở lại ổ đĩa khi lưu. Giải thích cách một dãy bit biểu diễn số, chữ hoặc màu.

### Kiến thức tiên quyết

Có thể bắt đầu ngay.

### Chủ đề

- Phần cứng và phần mềm
- CPU, RAM, lưu trữ và thiết bị vào/ra
- Hệ điều hành và ứng dụng
- Bit, byte, hệ nhị phân và hệ 16
- Unicode, UTF-8 (Unicode Transformation Format, 8-bit — dạng mã hóa văn bản dùng đơn vị 8 bit) và điểm ảnh RGB (Red, Green, Blue — ba kênh màu đỏ, lục và lam)
- Dung lượng, độ trễ và băng thông

### Ghi chú kiến thức

Khi mở ảnh, ứng dụng yêu cầu hệ điều hành đọc tệp vào bộ nhớ để giải mã. CPU thực hiện lệnh xử lý, còn bộ xử lý đồ họa có thể hỗ trợ hiển thị. Khi lưu, ứng dụng ghi phiên bản mới xuống ổ đĩa. Nếu đóng ứng dụng trước khi lưu, thay đổi trong RAM có thể mất.

Mỗi vị trí trong số nhị phân có trọng số là một lũy thừa của 2. Dãy 01000001 có giá trị 65 khi đọc như số nguyên không dấu và biểu diễn chữ A trong ASCII (American Standard Code for Information Interchange — bảng mã ký tự, chẳng hạn 65 biểu diễn chữ A). Một byte gồm tám bit nên có 256 mẫu. UTF-8 dùng từ một đến bốn byte cho một điểm mã Unicode.

Một pixel là một ô màu. Ảnh 2 × 2 có hai hàng, mỗi hàng hai ô, tổng cộng bốn pixel. Trong RGB 8 bit/kênh, mỗi ô lưu ba số từ 0 đến 255, lần lượt cho ánh sáng đỏ, lục và lam. Ô vàng (255, 255, 0) dùng một byte cho mỗi số, kể cả số 0. Ô vàng cần 3 byte; bốn ô cần 3 + 3 + 3 + 3 = 12 byte cho phần điểm ảnh thô. Nếu vẽ thêm một cột, ảnh có 3 × 2 = 6 ô và cần 18 byte.

Ảnh RGB 100 × 100 có ba kênh, mỗi kênh một byte, nên cần 30.000 byte cho điểm ảnh. Nén và thông tin mô tả ảnh hưởng đến kích thước tệp. Một MB (megabyte — đơn vị bằng 1.000.000 byte) là 1.000.000 byte, một MiB (mebibyte — đơn vị bằng 1.048.576 byte) là 1.048.576 byte. Độ trễ đo thời gian chờ, còn băng thông đo lượng dữ liệu truyền được trong một đơn vị thời gian.

### Học liệu

- [Người mới · Xem CS50x tuần 0 đến phần biểu diễn số, chữ và ảnh bằng bit.](https://cs50.harvard.edu/x/)
- [Đào sâu · Dựng cổng NOT và AND từ NAND trong dự án 1 của Nand2Tetris. Thử mọi tổ hợp đầu vào.](https://www.nand2tetris.org/project01)

### Bài thực hành

Ghi mẫu CPU, dung lượng RAM và ổ đĩa của máy. So bộ nhớ sử dụng trước và sau khi mở ảnh lớn. Nhận diện linh kiện qua ảnh tháo máy đúng mẫu hoặc máy thực hành đã ngắt nguồn. Tạo hai tệp UTF-8 chứa A và ế, không xuống dòng ở cuối, rồi so số byte.

### Dự án

Lập hồ sơ máy tính một trang với sơ đồ linh kiện, kết quả đo và đường đi của bức ảnh. So kích thước điểm ảnh đã tính với kích thước tệp và giải thích chênh lệch.

**Tự học chuyên sâu**

Tính dung lượng ảnh RGBA (Red, Green, Blue, Alpha — ba kênh màu và kênh alpha biểu diễn độ trong suốt) 1920 × 1080 với tám bit mỗi kênh rồi kiểm tra bằng chương trình. Đo thời gian đọc một tệp nhiều lần. Giải thích tác động có thể có của bộ nhớ đệm và một điều chưa thể kết luận từ phép đo.

### Năng lực đầu ra

Đọc thông số máy, ước lượng dung lượng dữ liệu thô và chỉ ra nơi dữ liệu được giữ trong từng bước.

### Tự đánh giá

Đổi 13 thành 1101 và giải thích trọng số từng bit. Chứng minh ảnh RGBA trên cần 8.294.400 byte. Chỉ bước lưu bền trên sơ đồ và nêu một lý do kích thước tệp khác kích thước điểm ảnh.

### Học liệu giảng dạy

- Slide · Vẽ SSD (Solid-State Drive — ổ lưu trữ dùng bộ nhớ bán dẫn) → RAM ↔ CPU. Cho học viên lần theo đường mở ảnh rồi thêm mũi tên từ RAM về SSD khi lưu.
- Thực hành · Dùng bốn thẻ 8, 4, 2, 1 để biểu diễn 5, 10 và 13. Đọc mẫu thẻ bạn học tạo.
- Quiz · Ảnh RGB 2 × 2 với một byte mỗi kênh cần bao nhiêu byte cho điểm ảnh? Đáp án: 4 × 3 = 12 byte.

Bắt đầu với [00 · Làm quen với các bộ phận máy tính](lessons/M01/00-tong-quan-linh-kien.pptx). Theo dõi một dòng chữ từ bàn phím lên màn hình rồi xuống ổ lưu trữ. Sau đó học cột Người mới theo thứ tự, hoặc chọn bài Chuyên sâu về phần muốn tìm hiểu kỹ. Mỗi file PowerPoint bằng tiếng Việt có 60 phút học và 30 phút thực hành.

[Lời giảng và lời giải · 00](lessons/M01/00-tong-quan-linh-kien.html) · [Tải cả 13 lời giảng song ngữ](lessons/M01-scripts-en-vi.zip)

| Linh kiện | Người mới | Chuyên sâu |
|---|---|---|
| Bo mạch chủ | [PowerPoint](lessons/M01/beginner/01-bo-mach-chu.pptx) · [Lời giảng và lời giải](lessons/M01/beginner/01-bo-mach-chu.html) | [PowerPoint](lessons/M01/mastery/01-bo-mach-chu.pptx) · [Lời giảng và lời giải](lessons/M01/mastery/01-bo-mach-chu.html) |
| Bộ xử lý trung tâm (CPU) | [PowerPoint](lessons/M01/beginner/02-cpu.pptx) · [Lời giảng và lời giải](lessons/M01/beginner/02-cpu.html) | [PowerPoint](lessons/M01/mastery/02-cpu.pptx) · [Lời giảng và lời giải](lessons/M01/mastery/02-cpu.html) |
| Bộ nhớ làm việc (RAM) | [PowerPoint](lessons/M01/beginner/03-ram.pptx) · [Lời giảng và lời giải](lessons/M01/beginner/03-ram.html) | [PowerPoint](lessons/M01/mastery/03-ram.pptx) · [Lời giảng và lời giải](lessons/M01/mastery/03-ram.html) |
| Ổ lưu trữ thể rắn (SSD) | [PowerPoint](lessons/M01/beginner/04-ssd.pptx) · [Lời giảng và lời giải](lessons/M01/beginner/04-ssd.html) | [PowerPoint](lessons/M01/mastery/04-ssd.pptx) · [Lời giảng và lời giải](lessons/M01/mastery/04-ssd.html) |
| Bộ xử lý đồ họa (GPU) | [PowerPoint](lessons/M01/beginner/05-gpu.pptx) · [Lời giảng và lời giải](lessons/M01/beginner/05-gpu.html) | [PowerPoint](lessons/M01/mastery/05-gpu.pptx) · [Lời giảng và lời giải](lessons/M01/mastery/05-gpu.html) |
| Bộ nguồn (PSU) | [PowerPoint](lessons/M01/beginner/06-bo-nguon.pptx) · [Lời giảng và lời giải](lessons/M01/beginner/06-bo-nguon.html) | [PowerPoint](lessons/M01/mastery/06-bo-nguon.pptx) · [Lời giảng và lời giải](lessons/M01/mastery/06-bo-nguon.html) |

### Bước tiếp theo

M02 Tư duy và lập trình, M05 Kiến trúc và hệ điều hành

### Chữ viết tắt trong module

- ASCII · American Standard Code for Information Interchange — bảng mã ký tự, chẳng hạn 65 biểu diễn chữ A
- CPU · Central Processing Unit — bộ xử lý trung tâm thực thi lệnh
- MB · megabyte — đơn vị bằng 1.000.000 byte
- MiB · mebibyte — đơn vị bằng 1.048.576 byte
- RAM · Random Access Memory — bộ nhớ tạm chứa dữ liệu chương trình đang dùng
- RGB · Red, Green, Blue — ba kênh màu đỏ, lục và lam
- RGBA · Red, Green, Blue, Alpha — ba kênh màu và kênh alpha biểu diễn độ trong suốt
- SSD · Solid-State Drive — ổ lưu trữ dùng bộ nhớ bán dẫn
- UTF-8 · Unicode Transformation Format, 8-bit — dạng mã hóa văn bản dùng đơn vị 8 bit

## M02 · Tư duy tính toán và lập trình

Nền tảng · Nhập môn · Người mới 32 giờ · Tự học 8 giờ

### Mục tiêu học tập

Chuyển yêu cầu bằng lời thành thuật toán có đầu vào, đầu ra và trường hợp biên. Viết lời giải bằng Python rồi đối chiếu với kết quả tính tay.

### Kiến thức tiên quyết

M01 Máy tính và thông tin

### Chủ đề

- Chia nhỏ vấn đề và chọn chi tiết cần thiết
- Mã giả và lưu đồ
- Biến, kiểu dữ liệu, điều kiện và vòng lặp
- Hàm và phạm vi biến
- Danh sách, từ điển và chuỗi
- Tệp JSON (JavaScript Object Notation — định dạng văn bản để lưu hoặc trao đổi dữ liệu), ngoại lệ, gỡ lỗi và kiểm thử

### Ghi chú kiến thức

Bắt đầu bằng ví dụ nhỏ tính được bằng tay. Để lọc việc chưa xong, duyệt danh sách có mã, tên và trạng thái. Sau mỗi lượt, kết quả phải chứa đúng các việc chưa xong đã duyệt. Dùng quy tắc này để kiểm tra cả danh sách rỗng.

Hãy đóng vai vòng lặp với ba việc: mã 11 chưa xong, mã 12 đã xong, mã 13 chưa xong. Bắt đầu với []. Sau việc 11, kết quả là [11]. Việc 12 đã xong nên kết quả vẫn là [11]. Việc 13 chưa xong nên kết quả thành [11, 13]. Chỉ trả kết quả sau khi đã xét hết. Nếu trả ngay ở lượt đầu, mã 13 sẽ không xuất hiện.

Trong Python, biến tham chiếu đến đối tượng. Sau b = a với a là danh sách, thêm phần tử qua b cũng làm danh sách mà a trỏ tới thay đổi. Hàm lọc có thể tạo danh sách mới để giữ nguyên đầu vào. Tách việc lọc, đọc tệp và hiển thị để dễ kiểm thử.

Tệp chưa có có thể là lần chạy đầu. Danh sách rỗng hợp lệ nghĩa là chưa có việc. Nếu JSON bị hỏng, báo lỗi và giữ tệp gốc để người dùng sửa. Lưu dữ liệu rồi mở lại ở phiên khác để kiểm tra.

### Học liệu

- [Người mới · Học hàm, điều kiện, vòng lặp, kiểm thử và thao tác tệp trong CS50P.](https://cs50.harvard.edu/python/)
- [Đào sâu · Đối chiếu thiết kế với các mục cấu trúc dữ liệu, vào/ra và ngoại lệ trong Python Tutorial.](https://docs.python.org/3/tutorial/)

### Bài thực hành

Vẽ lưu đồ đánh dấu hoàn tất rồi chạy tay với danh sách rỗng, mã đúng và mã không tồn tại. Viết hàm lọc việc chưa xong. Dự đoán kết quả và kiểm tra đầu vào vẫn nguyên vẹn.

### Dự án

Xây chương trình dòng lệnh để thêm, liệt kê và hoàn tất việc theo mã ổn định. Lưu JSON giữa các phiên. Viết ví dụ tạo hai việc trùng tên, hoàn tất một việc và mở lại danh sách.

**Tự học chuyên sâu**

Dùng dự án Python hoặc Java cũ để tách nghiệp vụ khỏi thao tác tệp. Viết test tái hiện một lỗi trạng thái và giữ làm test hồi quy. Thiết kế cách ghi tệp tạm rồi thay tệp đích trên cùng hệ thống tệp. Giải thích kết quả nếu bị dừng giữa chừng.

### Năng lực đầu ra

Viết chương trình nhỏ có lưu dữ liệu, đọc được lỗi khi chạy và chuyển yêu cầu thành kiểm thử lặp lại được.

### Tự đánh giá

Chứng minh ba lệnh hoạt động qua hai phiên. Thử danh sách rỗng, tên trùng và mã sai. Làm hỏng một bản sao JSON và xác nhận chương trình báo lỗi, giữ nguyên tệp. Giải thích khi nào vòng tìm việc dừng.

### Học liệu giảng dạy

- Slide · Đặt ba thẻ việc có mã khác nhau cạnh lưu đồ “Đã xong?” và mã giả cho vòng lặp.
- Thực hành · Một người đọc hướng dẫn, người còn lại lọc thẻ. Đổi vai và thử danh sách rỗng trước khi chạy Python.
- Quiz · Tìm theo tên khi hai việc trùng tên sẽ cập nhật việc nào? Đáp án phụ thuộc thứ tự tìm. Dùng mã duy nhất để chọn đúng việc.

### Bước tiếp theo

M03 Toán cho khoa học máy tính, M04 Cấu trúc dữ liệu và giải thuật, M05 Kiến trúc và hệ điều hành

### Chữ viết tắt trong module

- JSON · JavaScript Object Notation — định dạng văn bản để lưu hoặc trao đổi dữ liệu

## M03 · Toán học cho khoa học máy tính

Nền tảng · Trung bình · Người mới 40 giờ · Tự học 24 giờ

### Mục tiêu học tập

Biểu diễn điều kiện bằng logic, chứng minh tính chất rời rạc và dùng xác suất hoặc đại số tuyến tính để mô hình hóa quyết định.

### Kiến thức tiên quyết

M02 Tư duy và lập trình

### Chủ đề

- Mệnh đề, lượng từ và bảng chân trị
- Tập hợp, quan hệ và hàm
- Đếm, quy nạp và phản ví dụ
- Đồ thị và quan hệ tiên quyết
- Xác suất có điều kiện, độc lập và kỳ vọng
- Vector, tích vô hướng và nhân ma trận

### Ghi chú kiến thức

Gọi P là tập tiên quyết, D là tập đã hoàn thành. Điều kiện mở khóa là P ⊆ D. Nếu P rỗng, mọi D đều đạt. Phủ định của “mọi điều kiện đều đạt” là “có ít nhất một điều kiện chưa đạt”. Nhầm “mọi” với “một” có thể mở khóa quá sớm.

Với A dài 2 giờ được 3 điểm và B dài 3 giờ được 4 điểm, chọn cả hai dùng 2 + 3 = 5 giờ và đạt 3 + 4 = 7 điểm. Lịch này khả thi khi ngân sách là 5 giờ. Để gọi nó là tối ưu, hãy so với mọi lịch khả thi khác. Ví dụ, A và C tổng cộng 9 điểm nhưng cần 6 giờ, nên phải loại trước khi so điểm.

Quy nạp cần cơ sở và bước chuyển. Tập rỗng có một tập con. Thêm phần tử mới vào tập n phần tử sẽ nhân đôi số tập con vì mỗi tập cũ có hai lựa chọn: lấy hoặc bỏ phần tử mới. Số tập con tăng từ 2ⁿ lên 2⁽ⁿ⁺¹⁾.

Bốn thẻ gồm hai thẻ Toán và hai thẻ Mạng, mỗi thẻ có cơ hội được rút như nhau. Biết đã rút thẻ Toán thì chỉ còn hai khả năng. Nếu đã ôn một thẻ Toán, xác suất thẻ đó đã ôn là 1/2. Để tính kỳ vọng, nhân từng giá trị với xác suất rồi cộng. Kỳ vọng của tổng bằng tổng kỳ vọng cả khi các biến phụ thuộc nhau.

Vector x = (1, 0, 1) chọn buổi đầu và buổi cuối. Với thời lượng h = (2, 3, 4), tích vô hướng h·x bằng 6 giờ. Mỗi hàng trong ma trận A có thể đo một tài nguyên để Ax cho nhiều kết quả cùng lúc. Các số hạng trong từng hàng phải cùng đơn vị.

### Học liệu

- [Người mới · Làm ví dụ về mệnh đề, tập hợp, đếm và xác suất trong giáo trình mở MIT (Massachusetts Institute of Technology — Viện Công nghệ Massachusetts) 6.042J.](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)
- [Đào sâu · Học hệ phương trình và nhân ma trận ở phần I của MIT 18.06SC. Diễn giải từng hàng trong mô hình lịch học.](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/)

### Bài thực hành

Lập bảng chân trị cho điều kiện đã học cả A và B. Liệt kê các tập con của ba buổi và kiểm bằng quy nạp. Tự lập bảng thẻ đã ôn, tính xác suất theo môn rồi nhân tay ma trận 2 × 3 với vector chọn buổi.

### Dự án

Lập lịch trong 5 giờ với thời lượng (2, 3, 4) và điểm (3, 4, 6). Liệt kê tám cách chọn, tính giờ và điểm. In các lịch khả thi cùng lịch tốt nhất rồi đối chiếu bằng Python.

**Tự học chuyên sâu**

Dùng biến nhị phân và ràng buộc xⱼ ≤ xᵢ nếu buổi j cần buổi i. Kiểm mô hình quy hoạch tuyến tính nguyên hỗn hợp (MILP (Mixed-Integer Linear Programming — quy hoạch tuyến tính nguyên hỗn hợp)) bằng vét cạn bộ nhỏ. Thử tìm kiếm lân cận lớn (LNS (Large Neighborhood Search — tìm kiếm lân cận lớn, sửa một nhóm quyết định của nghiệm đang có)) trên bộ lớn, ghi nghiệm khả thi, thời gian, seed và cận. Chỉ kết luận tối ưu khi cận chứng minh được hoặc đã vét cạn.

### Năng lực đầu ra

Viết yêu cầu thành ký hiệu, dùng phản ví dụ để bác bỏ mệnh đề sai và giải thích từng hệ số trong mô hình.

### Tự đánh giá

Chứng minh có tám tập con. Dùng bảng để chứng minh hai buổi đầu đạt tối ưu 7 điểm trong 5 giờ. Viết điều kiện hai tiên quyết và phản ví dụ khi thay AND bằng OR. Giải thích mẫu số của xác suất có điều kiện.

### Học liệu giảng dạy

- Slide · Vẽ tập yêu cầu và tập đã học. Dùng ba ô bật/tắt để chọn thẻ buổi học và tính giờ.
- Thực hành · Chia tám lịch cho các nhóm tính giờ, điểm và chứng minh không sót lịch.
- Quiz · B cần A. Nếu xB = 0 thì xA phải bằng 0 không? Không. Điều kiện xB ≤ xA cho phép (1, 0).

### Bước tiếp theo

M04 Cấu trúc dữ liệu và giải thuật

### Chữ viết tắt trong module

- LNS · Large Neighborhood Search — tìm kiếm lân cận lớn, sửa một nhóm quyết định của nghiệm đang có
- MILP · Mixed-Integer Linear Programming — quy hoạch tuyến tính nguyên hỗn hợp
- MIT · Massachusetts Institute of Technology — Viện Công nghệ Massachusetts

## M04 · Cấu trúc dữ liệu và giải thuật

Cốt lõi · Trung bình · Người mới 48 giờ · Tự học 32 giờ

### Mục tiêu học tập

Chọn cấu trúc dữ liệu theo thao tác cần thực hiện, giải thích tính đúng và dự đoán chi phí khi đầu vào tăng.

### Kiến thức tiên quyết

M02 Tư duy và lập trình, M03 Toán cho khoa học máy tính

### Chủ đề

- Mảng, danh sách liên kết và chi phí đọc, chèn, xóa
- Stack, queue, bảng băm, va chạm và hệ số tải
- Cây tìm kiếm, heap, đồ thị, BFS (Breadth-First Search — tìm kiếm theo chiều rộng, thăm đồ thị từng lớp) và DFS (Depth-First Search — tìm kiếm theo chiều sâu, đi sâu một nhánh trước)
- Sắp xếp, tìm kiếm nhị phân và bất biến vòng lặp
- Tham lam, quy hoạch động và phản ví dụ
- Độ phức tạp thời gian, bộ nhớ, trường hợp xấu nhất và chi phí khấu hao

### Ghi chú kiến thức

Mảng cho phép tính địa chỉ từ chỉ số, nhưng chèn vào đầu mảng đặc phải dời các phần tử. Danh sách liên kết chỉ cần đổi vài liên kết khi đã biết vị trí. Phải tính cả thời gian tìm vị trí đó.

Stack lấy phần tử mới nhất trước, phù hợp cho quay lui. Queue lấy phần tử cũ nhất trước, giúp BFS thăm từng lớp. Với danh sách kề và đánh dấu ngay khi đưa đỉnh vào hàng, BFS dùng O(V + E) thời gian và tìm được đường ít cạnh nhất trên đồ thị không trọng số.

Hàm băm chọn vùng tra cứu. Khi va chạm, cần so sánh khóa. Chi phí kỳ vọng O(1) phụ thuộc phân bố khóa và hệ số tải. Cây tìm kiếm cân bằng hỗ trợ truy vấn khoảng và giữ chi phí tìm O(log n).

Với đồng 1, 3, 4 và tổng 6, lấy đồng lớn nhất trước dùng ba đồng trong khi 3 + 3 chỉ cần hai. Quy hoạch động đặt d[0] = 0 rồi chọn d[s] nhỏ nhất trong các giá trị 1 + d[s − c] với đồng c hợp lệ và tổng trước đạt được. Với k mệnh giá và tổng S, chi phí là O(kS) thời gian, O(S) bộ nhớ.

### Học liệu

- [Người mới · Xem tuần giải thuật và cấu trúc dữ liệu của CS50x rồi tự truy vết một phép tìm.](https://cs50.harvard.edu/x/)
- [Đào sâu · Làm bài tìm kiếm đồ thị và quy hoạch động trong MIT (Massachusetts Institute of Technology — Viện Công nghệ Massachusetts) 6.006 trước khi xem lời giải.](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

### Bài thực hành

Truy vết stack và queue trên giấy, dùng bảng băm đếm tần suất rồi cài tìm kiếm nhị phân. Thử mảng rỗng, khóa trùng, khóa vắng, khóa ở hai đầu. Đếm số phép so sánh khi tăng gấp đôi đầu vào.

### Dự án

Tìm đường ít chặng giữa các phòng học. Đọc danh sách cạnh, dựng danh sách kề, lưu đỉnh cha khi chạy BFS rồi in đường đi. Nộp sơ đồ, mã và test cho cùng một phòng, chu trình và đích không tới được.

**Tự học chuyên sâu**

Thiết kế hai cách giải bài xếp lịch hoặc đổi tiền. Tìm phản ví dụ cho một quy tắc chọn nhanh và so với vét cạn trên bộ nhỏ. Đo thời gian, bộ nhớ và nêu kích thước đầu vào phù hợp từng cách.

### Năng lực đầu ra

Mô hình hóa bài toán, kiểm thử lời giải và nêu các giả thiết bảo đảm kết quả đúng.

### Tự đánh giá

Phục dựng đường BFS ngắn nhất trên đồ thị mới, giải thích tập đã thăm và suy ra cận thời gian từ số lượt xét đỉnh, cạnh. Mức nâng cao cần chỉ ra một thay đổi làm mất bảo đảm tối ưu.

### Học liệu giảng dạy

- Slide · Vẽ A–B–D và A–C–E–D, tô từng lớp từ A rồi truy ngược đỉnh cha từ D.
- Thực hành đôi · Một người giữ thẻ đỉnh trong hàng đợi, người kia đánh dấu đã thấy. Thêm cạnh B–C và giải thích vì sao không xếp trùng đỉnh.
- Quiz · Nếu mỗi cạnh tốn thời gian khác nhau, BFS có tìm đường nhanh nhất? BFS tối thiểu hóa số cạnh. Hai cạnh nhanh có thể mất ít thời gian hơn một cạnh chậm.

### Bước tiếp theo

M07 Cơ sở dữ liệu, M10 Chọn hướng chuyên sâu

### Chữ viết tắt trong module

- BFS · Breadth-First Search — tìm kiếm theo chiều rộng, thăm đồ thị từng lớp
- DFS · Depth-First Search — tìm kiếm theo chiều sâu, đi sâu một nhánh trước
- MIT · Massachusetts Institute of Technology — Viện Công nghệ Massachusetts

## M05 · Kiến trúc máy tính và hệ điều hành

Cốt lõi · Trung bình · Người mới 40 giờ · Tự học 32 giờ

### Mục tiêu học tập

Theo dấu một lệnh máy khi nó cập nhật thanh ghi. Giải thích cách hệ điều hành chia CPU (Central Processing Unit — bộ xử lý trung tâm thực thi lệnh), bảo vệ bộ nhớ và lưu dữ liệu.

### Kiến thức tiên quyết

M01 Máy tính và thông tin, M02 Tư duy và lập trình

### Chủ đề

- Cổng logic, bộ cộng, ALU (Arithmetic Logic Unit — khối thực hiện phép toán số học và logic), thanh ghi và chu trình lệnh
- Tập lệnh, hợp ngữ, mã máy, cache và RAM (Random Access Memory — bộ nhớ tạm chứa dữ liệu chương trình đang dùng)
- Kernel, lời gọi hệ thống, tiến trình, luồng và lập lịch
- Địa chỉ ảo, phân trang, lỗi trang và bộ nhớ thường trú
- Hệ thống tệp, thư mục, bộ đệm và ghi bền
- Đồng thời, tranh chấp, mutex và deadlock

### Ghi chú kiến thức

Cổng logic xử lý bit theo bảng chân trị. ALU tính kết quả từ đầu vào hiện tại, còn thanh ghi giữ giá trị qua nhịp đồng hồ. Bộ đếm chương trình trỏ đến lệnh cần lấy. Bộ điều khiển giải mã, chọn đường dữ liệu rồi CPU cập nhật thanh ghi hoặc bộ nhớ.

Tiến trình có không gian địa chỉ ảo và tài nguyên do kernel quản lý. Các luồng trong cùng tiến trình chia sẻ dữ liệu nhưng có ngăn xếp và trạng thái thực thi riêng. Chương trình dùng lời gọi hệ thống để yêu cầu kernel đọc tệp hoặc tạo tiến trình theo quyền.

Bảng trang ánh xạ trang ảo sang khung nhớ vật lý. Khi thiếu trang, kernel có thể cấp khung hoặc nạp dữ liệu. RSS (Resident Set Size — dung lượng bộ nhớ của tiến trình hiện nằm trong RAM) đo phần đang ở RAM, còn kích thước địa chỉ ảo có thể gồm cả vùng chỉ đặt chỗ. Dữ liệu ghi tệp có thể còn trong bộ đệm. Cam kết lưu bền phụ thuộc bước đồng bộ và hệ thống lưu trữ.

Hai luồng tăng cùng một biến có thể đọc cùng giá trị cũ rồi ghi cùng kết quả, làm mất một lượt tăng. Mutex bảo vệ chuỗi đọc–sửa–ghi. Giữ nhiều khóa theo thứ tự khác nhau có thể gây vòng chờ vô hạn. Thống nhất thứ tự lấy khóa giúp tránh vòng chờ.

### Học liệu

- [Người mới · Dùng CPU Emulator trong dự án 4 của Nand2Tetris để theo dõi thanh ghi qua mỗi lệnh.](https://www.nand2tetris.org/project04)
- [Đào sâu · Đọc các chương OSTEP (Operating Systems: Three Easy Pieces — giáo trình về hệ điều hành) về tiến trình, không gian địa chỉ, khóa và hệ thống tệp rồi làm bài mô phỏng.](https://pages.cs.wisc.edu/~remzi/OSTEP/)

### Bài thực hành

Trên Linux, chạy sleep 60 ở nền và dùng ps xem PID (Process Identifier — mã tiến trình), PID cha và trạng thái. Đo RSS trước và sau khi chương trình Python cấp phát rồi giữ một bytearray 16 MiB (mebibyte — đơn vị bằng 1.048.576 byte). Tạo tệp, đọc lại sau khi chương trình thoát và vẽ các lớp đã đi qua.

### Dự án

Lập sổ quan sát một tiến trình của bạn, ghi lệnh chạy, cây cha–con, RSS và các tệp mở trong /proc/PID/fd. Vẽ đường đi của một lần ghi tệp và dự đoán dữ liệu còn lại sau khi thoát.

**Tự học chuyên sâu**

Viết hai bộ đếm đa luồng bằng Java hoặc C++, một dùng mutex, một dùng biến nguyên tử. Đối chiếu số lần tăng, đo khi thêm luồng và giải thích tranh chấp. Truy vết đoạn hợp ngữ Hack để nối phép cộng với thanh ghi.

### Năng lực đầu ra

Phân biệt CPU bận và áp lực bộ nhớ bằng số đo, vẽ ranh giới ứng dụng/kernel và chỉ rõ dữ liệu chia sẻ giữa các luồng.

### Tự đánh giá

Dự đoán trạng thái tiến trình đang ngủ, giải thích chênh lệch giữa địa chỉ ảo và RSS, vẽ lịch xen kẽ làm mất cập nhật. Dùng số đo bảo vệ lựa chọn đồng bộ và chỉ ra giới hạn thí nghiệm.

### Học liệu giảng dạy

- Slide · Vẽ LOAD, ADD, STORE cạnh ba ô nhớ. Vẽ hai luồng cùng đọc 4 và khoanh ba bước cần khóa.
- Thực hành · Hai người cùng đọc số trên bảng, cộng một trên giấy và ghi lại. Thử lại khi chỉ người cầm thẻ khóa được làm cả ba bước.
- Quiz · Hai luồng cùng đọc 4 và cùng ghi 5. Tổng tăng bao nhiêu? Chỉ tăng 1 vì hai lần ghi cùng giá trị.

### Bước tiếp theo

M06 Mạng máy tính và Internet, M09 Hạ tầng và đám mây

### Chữ viết tắt trong module

- ALU · Arithmetic Logic Unit — khối thực hiện phép toán số học và logic
- CPU · Central Processing Unit — bộ xử lý trung tâm thực thi lệnh
- MiB · mebibyte — đơn vị bằng 1.048.576 byte
- OSTEP · Operating Systems: Three Easy Pieces — giáo trình về hệ điều hành
- PID · Process Identifier — mã tiến trình
- RAM · Random Access Memory — bộ nhớ tạm chứa dữ liệu chương trình đang dùng
- RSS · Resident Set Size — dung lượng bộ nhớ của tiến trình hiện nằm trong RAM

## M06 · Mạng máy tính và Internet

Cốt lõi · Trung bình · Người mới 30 giờ · Tự học 24 giờ

### Mục tiêu học tập

Theo dấu yêu cầu web qua mạng cục bộ đến Internet. Tính địa chỉ mạng và chọn đúng lớp để kiểm tra khi kết nối lỗi.

### Kiến thức tiên quyết

M05 Kiến trúc và hệ điều hành

### Chủ đề

- Mô hình OSI (Open Systems Interconnection — mô hình tham chiếu bảy lớp mạng), TCP (Transmission Control Protocol — giao thức truyền luồng byte tin cậy theo thứ tự)/IP (Internet Protocol — giao thức địa chỉ và chuyển gói giữa các mạng) và đóng gói
- Ethernet, MAC (Media Access Control — trong bài mạng, địa chỉ MAC nhận diện giao diện ở lớp liên kết), ARP (Address Resolution Protocol — giao thức tìm địa chỉ lớp liên kết từ địa chỉ IPv4 trên mạng cục bộ), switch và router
- IPv4 (Internet Protocol version 4 — phiên bản IP dùng địa chỉ 32 bit), subnet mask, CIDR (Classless Inter-Domain Routing — cách dùng tiền tố mạng như /26), gateway và DHCP (Dynamic Host Configuration Protocol — giao thức tự cấp cấu hình mạng cho máy)
- IP, TCP, UDP (User Datagram Protocol — giao thức gửi gói dữ liệu độc lập), cổng và socket
- DNS (Domain Name System — hệ thống tra cứu tên miền, ví dụ tìm địa chỉ máy chủ), HTTP (Hypertext Transfer Protocol — giao thức yêu cầu và phản hồi trên web), HTTPS (Hypertext Transfer Protocol Secure — HTTP qua kết nối được bảo vệ bằng TLS) và TLS (Transport Layer Security — giao thức bảo vệ kết nối khi truyền dữ liệu)
- Bảo vệ kết nối, kiểm tra chứng chỉ và quyền truy cập dịch vụ

### Ghi chú kiến thức

Các lớp mạng lần lượt đóng gói dữ liệu. Trong LAN (Local Area Network — mạng cục bộ, ví dụ mạng trong một phòng máy) Ethernet, switch chuyển frame theo địa chỉ MAC. Router chọn chặng kế tiếp theo tiền tố IP đích. Gói thường được đặt vào frame mới sau mỗi router. OSI gọi tên các chức năng, TCP/IP mô tả bộ giao thức thực tế.

Với 192.168.10.0/26, sáu bit cuối tạo 64 địa chỉ. .0 là địa chỉ mạng, .63 là broadcast, .1–.62 dành cho host. Tiền tố giúp host quyết định gửi trực tiếp hay qua gateway. DHCP có thể cấp địa chỉ, tiền tố, gateway và máy chủ DNS.

DNS tra bản ghi theo tên. A và AAAA cung cấp địa chỉ IP. Với HTTPS qua HTTP/1.1 hoặc HTTP/2, máy khách mở TCP rồi dùng TLS để kiểm chứng máy chủ và bảo vệ dữ liệu. HTTP/3 dùng QUIC trên UDP. Mã 404 cho thấy đã nhận được phản hồi ở lớp ứng dụng.

Thời gian yêu cầu gồm phân giải tên, kết nối, truyền và xử lý. Lần sau có thể dùng lại DNS, kết nối hoặc nội dung đệm. Giữ nguyên URL (Uniform Resource Locator — địa chỉ tài nguyên, chẳng hạn địa chỉ một trang web) và điều kiện mạng, ghi trạng thái cache rồi đối chiếu biểu đồ thời gian trong trình duyệt.

### Học liệu

- [Người mới · Đọc bài về cách Internet hoạt động của MDN (Mozilla Developer Network — tên gốc của MDN Web Docs, bộ tài liệu phát triển web) và vẽ đường đi giữa hai mạng.](https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/How_does_the_Internet_work)
- [Đào sâu · Làm bài subnet tương tác và Wireshark Labs với bản ghi mẫu của Kurose & Ross.](https://gaia.cs.umass.edu/kurose_ross/)

### Bài thực hành

Chia 192.168.10.0/24 thành bốn mạng /26. Ghi địa chỉ mạng, broadcast và một gateway hợp lệ mỗi mạng. Mở thẻ Network trong trình duyệt, ghi URL, mã trạng thái, giao thức và thời gian chờ.

### Dự án

Dựng hai LAN trong trình mô phỏng với một router và hai switch. Đặt máy khách ở 192.168.10.2/26, máy chủ web ở .66/26, cổng router ở .1 và .65. Đặt gateway cùng subnet cho từng máy, mở trang từ máy khách và lưu kết quả.

**Tự học chuyên sâu**

Đo riêng thời gian DNS, kết nối và chờ byte đầu trên dịch vụ của mình. So ít nhất năm lượt truy cập và ghi điều kiện cache. Chỉ ra địa chỉ hoặc tên mà switch, router, ứng dụng dùng và chọn bước đáng tối ưu.

### Năng lực đầu ra

Lập sơ đồ địa chỉ cho LAN nhỏ, kết nối hai subnet và diễn giải kết quả theo từng lớp.

### Tự đánh giá

Tính đúng dải host của bốn subnet. Nhờ bạn dựng lại LAN theo tài liệu. Nếu IP dùng được nhưng tên miền không phân giải, nêu phép kiểm tra DNS và lý do.

### Học liệu giảng dạy

- Slide · Vẽ laptop – switch – router – switch – server. Ghi IP đích lên gói, MAC chặng kế lên frame rồi vẽ frame mới sau router.
- Thực hành · Dùng hai phong bì lồng nhau. Thay nhãn ngoài ở mỗi chặng và giữ nhãn đích bên trong.
- Quiz · Khi .2/26 gửi đến .66, ARP tra MAC của ai? MAC của gateway trong LAN của .2 vì .66 thuộc subnet khác.

### Bước tiếp theo

M08 Kỹ nghệ phần mềm, M09 Hạ tầng và đám mây

### Chữ viết tắt trong module

- ARP · Address Resolution Protocol — giao thức tìm địa chỉ lớp liên kết từ địa chỉ IPv4 trên mạng cục bộ
- CIDR · Classless Inter-Domain Routing — cách dùng tiền tố mạng như /26
- DHCP · Dynamic Host Configuration Protocol — giao thức tự cấp cấu hình mạng cho máy
- DNS · Domain Name System — hệ thống tra cứu tên miền, ví dụ tìm địa chỉ máy chủ
- HTTP · Hypertext Transfer Protocol — giao thức yêu cầu và phản hồi trên web
- HTTPS · Hypertext Transfer Protocol Secure — HTTP qua kết nối được bảo vệ bằng TLS
- IP · Internet Protocol — giao thức địa chỉ và chuyển gói giữa các mạng
- IPv4 · Internet Protocol version 4 — phiên bản IP dùng địa chỉ 32 bit
- LAN · Local Area Network — mạng cục bộ, ví dụ mạng trong một phòng máy
- MAC · Media Access Control — trong bài mạng, địa chỉ MAC nhận diện giao diện ở lớp liên kết
- MDN · Mozilla Developer Network — tên gốc của MDN Web Docs, bộ tài liệu phát triển web
- OSI · Open Systems Interconnection — mô hình tham chiếu bảy lớp mạng
- TCP · Transmission Control Protocol — giao thức truyền luồng byte tin cậy theo thứ tự
- TLS · Transport Layer Security — giao thức bảo vệ kết nối khi truyền dữ liệu
- UDP · User Datagram Protocol — giao thức gửi gói dữ liệu độc lập
- URL · Uniform Resource Locator — địa chỉ tài nguyên, chẳng hạn địa chỉ một trang web

## M07 · Cơ sở dữ liệu và quản lý dữ liệu

Cốt lõi · Trung bình · Người mới 32 giờ · Tự học 28 giờ

### Mục tiêu học tập

Biến yêu cầu nghiệp vụ thành mô hình dữ liệu, giữ ràng buộc khi cập nhật đồng thời và đọc kế hoạch thực thi truy vấn.

### Kiến thức tiên quyết

M04 Cấu trúc dữ liệu và giải thuật

### Chủ đề

- ERD (Entity–Relationship Diagram — sơ đồ thực thể và mối quan hệ), thực thể, số lượng liên kết, khóa chính và khóa ngoại
- SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu quan hệ), JOIN, GROUP BY, NULL và ràng buộc
- Phụ thuộc hàm, chuẩn hóa và bất thường cập nhật
- Chỉ mục B-tree, độ chọn lọc và EXPLAIN
- Giao dịch, ACID (Atomicity, Consistency, Isolation, Durability — bốn tính chất của giao dịch: nguyên tử, nhất quán, cô lập, bền vững), mức cô lập và phục hồi
- NoSQL (Not Only SQL — tên chung cho các hệ dữ liệu như kho tài liệu hoặc khóa–giá trị), mô hình tài liệu, nhúng và tham chiếu

### Ghi chú kiến thức

Mỗi hàng đăng ký nối người học với lớp. Khóa ghép (learner_id, class_id) ngăn đăng ký trùng. Nếu sao tên sang nhiều hàng thì đổi tên phải sửa nhiều bản. Lưu tên trong bảng người học, dùng khóa ngoại tham chiếu rồi JOIN khi đọc.

Chỉ mục B-tree sắp thứ tự khóa để tìm giá trị và khoảng. Khi cần gần hết hàng, quét tuần tự có thể rẻ hơn tra chỉ mục nhiều lần. Chỉ mục tốn dung lượng và tăng chi phí ghi. So loại scan, số hàng ước lượng và thực tế để giải thích kế hoạch.

Giao dịch gom thay đổi để commit hoặc rollback cùng nhau. Trong ACID, tính nguyên tử áp dụng cả nhóm. Tính nhất quán dựa vào ràng buộc và nghiệp vụ. Mức cô lập kiểm soát tương tác giữa các giao dịch. Tính bền vững bảo vệ dữ liệu đã commit theo cam kết lưu trữ.

Có thể nhúng dữ liệu thường được đọc cùng nhau, như các dòng của đơn hàng. Khi sao thông tin ở nhiều tài liệu, cần chọn nguồn cập nhật và cách đồng bộ. Chọn nhúng hay tham chiếu dựa trên kích thước, tần suất đổi và kiểu truy vấn.

### Học liệu

- [Người mới · Làm bài về bảng, JOIN, tổng hợp, khóa ngoại và giao dịch trong PostgreSQL Tutorial.](https://www.postgresql.org/docs/current/tutorial.html)
- [Đào sâu · Sau khi có dự án SQL chạy được, học chỉ mục, lập kế hoạch truy vấn và điều khiển đồng thời trong CMU (Carnegie Mellon University — Đại học Carnegie Mellon) 15-445.](https://15445.courses.cs.cmu.edu/)

### Bài thực hành

Tạo bảng người học, lớp và đăng ký. Dùng LEFT JOIN và đếm khóa người học phía đăng ký để tính sĩ số cả lớp rỗng. Thử đăng ký trùng và khóa ngoại sai.

### Dự án

Thiết kế cơ sở dữ liệu lớp giới hạn chỗ. Nộp ERD, lệnh tạo bảng, dữ liệu mẫu và báo cáo chỗ còn lại. Trong một giao dịch, giảm chỗ bằng UPDATE với điều kiện còn chỗ. Chỉ thêm đăng ký khi cập nhật đúng một hàng. Rollback cả giao dịch nếu thêm thất bại.

**Tự học chuyên sâu**

Mở hai phiên SQL để cùng lấy chỗ cuối. Ghi trình tự rồi kiểm số chỗ và đăng ký. Tạo bộ dữ liệu lớn phân bố lệch, so EXPLAIN ANALYZE của SELECT trước và sau khi thêm chỉ mục. Giải thích vì sao vẫn có thể quét bảng.

### Năng lực đầu ra

Tạo schema có ràng buộc, viết báo cáo JOIN, bảo toàn số chỗ và dùng kế hoạch thực thi để đánh giá chỉ mục.

### Tự đánh giá

Báo cáo phải có lớp rỗng, đăng ký trùng không mất chỗ và chỉ một yêu cầu lấy được chỗ cuối. Mức nâng cao cần giải thích cơ chế giữ bất biến và chi phí ghi của chỉ mục.

### Học liệu giảng dạy

- Slide · Vẽ hai người, hai lớp và thẻ đăng ký nối từng cặp. Xếp thẻ thành bảng có hai cột khóa ngoại.
- Thực hành · Phát một vé cho chỗ cuối. Cho hai người cùng đọc “còn một chỗ” rồi ghi đăng ký. Thử lại khi kiểm tra và lấy vé trong cùng một lượt độc quyền.
- Quiz · COUNT(enrollment.learner_id) sau LEFT JOIN trả gì với lớp rỗng? Bằng 0 vì COUNT theo cột bỏ qua NULL.

### Bước tiếp theo

M08 Kỹ nghệ phần mềm

### Chữ viết tắt trong module

- ACID · Atomicity, Consistency, Isolation, Durability — bốn tính chất của giao dịch: nguyên tử, nhất quán, cô lập, bền vững
- CMU · Carnegie Mellon University — Đại học Carnegie Mellon
- ERD · Entity–Relationship Diagram — sơ đồ thực thể và mối quan hệ
- NoSQL · Not Only SQL — tên chung cho các hệ dữ liệu như kho tài liệu hoặc khóa–giá trị
- SQL · Structured Query Language — ngôn ngữ truy vấn dữ liệu quan hệ

## M08 · Kỹ nghệ phần mềm

Ứng dụng · Trung bình · Người mới 48 giờ · Tự học 36 giờ

### Mục tiêu học tập

Chuyển yêu cầu “ai chỉ quản lý việc của người đó” thành hợp đồng API (Application Programming Interface — giao diện để chương trình gọi chức năng của nhau), quy tắc trong mã và kiểm thử chạy lại được.

### Kiến thức tiên quyết

M06 Mạng máy tính và Internet, M07 Cơ sở dữ liệu

### Chủ đề

- OOP (Object-Oriented Programming — lập trình hướng đối tượng), đóng gói và bất biến
- SOLID (Single Responsibility, Open–Closed, Liskov Substitution, Interface Segregation, Dependency Inversion — năm nguyên lý thiết kế: đơn trách nhiệm, đóng–mở, thay thế Liskov, phân tách giao diện, đảo ngược phụ thuộc), tách trách nhiệm và mẫu Strategy
- Biểu đồ lớp và tuần tự UML (Unified Modeling Language — ngôn ngữ mô hình hóa, dùng để vẽ sơ đồ lớp và trình tự)
- Git, nhánh tính năng, review và tích hợp
- REST (Representational State Transfer — kiểu kiến trúc dịch vụ web tổ chức quanh tài nguyên) API, kiểm tra đầu vào, xác thực và phân quyền
- Kiểm thử đơn vị, tích hợp và đầu cuối

### Ghi chú kiến thức

Bắt đầu với một bất biến: việc đã hoàn tất phải có thời điểm hoàn tất. Phương thức complete() có thể cập nhật cả hai trường. Giữ quy tắc trong lớp nghiệp vụ, để HTTP (Hypertext Transfer Protocol — giao thức yêu cầu và phản hồi trên web) handler chuyển JSON (JavaScript Object Notation — định dạng văn bản để lưu hoặc trao đổi dữ liệu) thành lời gọi. Nhờ đó có thể kiểm thử quy tắc riêng.

Theo yêu cầu sửa việc từ trình duyệt qua xác thực, bộ xử lý, dịch vụ và kho dữ liệu. Phiên cho biết ai đang gửi. Kiểm tra quyền cần xét hành động, mã người dùng và chủ chính bản ghi. Dùng thư viện phiên và hàm băm mật khẩu chuyên dụng.

Áp dụng SOLID khi có lý do thay đổi. Nếu việc thường và khẩn có quy tắc hạn khác nhau, Strategy cho phép thay quy tắc qua một giao diện. Kiểm bằng ví dụ cho cả hai. Một quy tắc ổn định có thể chỉ cần một hàm nhỏ.

Hợp đồng API quy định phương thức, đường dẫn, dữ liệu và kết quả. Với POST /tasks, nêu trường bắt buộc và mã 201 khi tạo thành công. Test đơn vị kiểm trạng thái. Test tích hợp dùng database thử. Test đầu cuối đi qua đăng nhập, tạo việc và tải lại trang.

### Học liệu

- [Người mới · Đọc phần lập trình hướng đối tượng trên Dev.java và mô hình hóa một việc bằng lớp.](https://dev.java/learn/)
- [Người mới · Làm theo Spring REST Guide để trả về một việc ở dạng JSON.](https://spring.io/guides/gs/rest-service/)
- [Đào sâu · Dùng Testing the Web Layer của Spring để tách test HTTP và test nghiệp vụ.](https://spring.io/guides/gs/testing-web/)
- [Đào sâu · Đối chiếu bảng quyền với hướng dẫn phân quyền của OWASP (Open Worldwide Application Security Project — dự án mở về bảo mật ứng dụng).](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)

### Bài thực hành

Tạo tài khoản Alex và Ben. Lập bảng quyền xem, sửa, xóa việc của Alex cho khách, Alex và Ben. Viết test cho từng ô. Dùng nhánh Git đổi một quy tắc, chạy lại test và giải thích thay đổi trong commit.

### Dự án

Đưa trình quản lý việc lên web với phiên đăng nhập, thêm và hoàn tất việc, lưu SQL (Structured Query Language — ngôn ngữ truy vấn dữ liệu quan hệ). Bàn giao sơ đồ tuần tự, hợp đồng ba endpoint, dữ liệu mẫu, hướng dẫn chạy và bộ test. Người mới có thể dùng một trang HTML (HyperText Markup Language — ngôn ngữ đánh dấu cấu trúc trang web).

**Tự học chuyên sâu**

Từ API cũ, lần theo yêu cầu qua controller, service và giao dịch. Thiết kế xử lý hai yêu cầu sửa cùng phiên bản, chẳng hạn dùng trường phiên bản và cập nhật có điều kiện. Kiểm bằng hai giao dịch và so với dùng khóa.

### Năng lực đầu ra

Người khác có thể lấy mã, chạy test và đăng nhập hai tài khoản để xác nhận mỗi tài khoản chỉ sửa được dữ liệu được phép.

### Tự đánh giá

Dữ liệu còn sau khi khởi động lại, yêu cầu sai có lỗi rõ, kết quả khớp bảng quyền và nghiệp vụ có test riêng. Mức nâng cao cần chứng minh chỉ một trong hai cập nhật cùng phiên bản thành công và giải thích phản hồi còn lại.

### Học liệu giảng dạy

- Slide · Vẽ Người dùng → API → Cơ sở dữ liệu. Gắn chủ sở hữu lên thẻ việc và tô màu bảng quyền.
- Thực hành đôi · Một bạn đóng vai API. Bạn kia đưa phiếu người dùng, hành động và chủ sở hữu. Kiểm quyền trước khi đổi thẻ.
- Quiz · Ben đã đăng nhập có được hoàn tất việc của Alex? Không. Phiên xác thực Ben, còn quy tắc chủ sở hữu từ chối thao tác.

### Bước tiếp theo

M09 Hạ tầng và đám mây

### Chữ viết tắt trong module

- API · Application Programming Interface — giao diện để chương trình gọi chức năng của nhau
- HTML · HyperText Markup Language — ngôn ngữ đánh dấu cấu trúc trang web
- HTTP · Hypertext Transfer Protocol — giao thức yêu cầu và phản hồi trên web
- JSON · JavaScript Object Notation — định dạng văn bản để lưu hoặc trao đổi dữ liệu
- OOP · Object-Oriented Programming — lập trình hướng đối tượng
- OWASP · Open Worldwide Application Security Project — dự án mở về bảo mật ứng dụng
- REST · Representational State Transfer — kiểu kiến trúc dịch vụ web tổ chức quanh tài nguyên
- SOLID · Single Responsibility, Open–Closed, Liskov Substitution, Interface Segregation, Dependency Inversion — năm nguyên lý thiết kế: đơn trách nhiệm, đóng–mở, thay thế Liskov, phân tách giao diện, đảo ngược phụ thuộc
- SQL · Structured Query Language — ngôn ngữ truy vấn dữ liệu quan hệ
- UML · Unified Modeling Language — ngôn ngữ mô hình hóa, dùng để vẽ sơ đồ lớp và trình tự

## M09 · Hạ tầng và điện toán đám mây

Ứng dụng · Khá khó · Người mới 36 giờ · Tự học 30 giờ

### Mục tiêu học tập

Triển khai một phiên bản ứng dụng lên Linux, lần theo yêu cầu, xác định nơi lưu dữ liệu và phục hồi từ bản phát hành đã biết.

### Kiến thức tiên quyết

M05 Kiến trúc và hệ điều hành, M06 Mạng máy tính và Internet, M08 Kỹ nghệ phần mềm

### Chủ đề

- Linux server, tài khoản dịch vụ, quyền tệp và log
- Máy ảo, container, image và volume
- Dockerfile, Compose và mạng nội bộ
- Nginx reverse proxy, TLS (Transport Layer Security — giao thức bảo vệ kết nối khi truyền dữ liệu) và kiểm tra sức khỏe
- CI (Continuous Integration — tích hợp liên tục, tự động kiểm tra thay đổi mã)/CD (Continuous Delivery — chuyển giao liên tục, giữ phiên bản đã kiểm thử sẵn sàng phát hành), phát hành, sao lưu và phục hồi
- Giám sát, độ trễ, tỉ lệ lỗi, AWS (Amazon Web Services — nền tảng điện toán đám mây của Amazon) và Azure

### Ghi chú kiến thức

Máy ảo có hệ điều hành khách và kernel riêng. Container Linux dùng chung kernel của máy chủ và cách ly tài nguyên mà tiến trình thấy. Image gồm lớp chỉ đọc cùng chỉ dẫn chạy. Container có lớp ghi riêng. Volume giúp dữ liệu tồn tại khi thay container.

Trình duyệt gửi đến Nginx. Proxy chuyển vào API (Application Programming Interface — giao diện để chương trình gọi chức năng của nhau) trên mạng nội bộ. API tra database bằng tên dịch vụ. Cổng công bố trên máy chủ có thể khác cổng trong container. Dùng chung mã yêu cầu trong log để theo dấu từng chặng.

CI chạy test và xây image gắn với commit. Pipeline triển khai đúng image đã thử, chờ ứng dụng sẵn sàng rồi thử đọc, ghi qua proxy. Theo dõi tỉ lệ lỗi và độ trễ p95, mốc mà khoảng 95% yêu cầu hoàn tất trong thời gian bằng hoặc ngắn hơn. Ghi số mẫu và khoảng đo.

Volume vẫn có thể mất cùng ổ đĩa. Sao lưu nhất quán bằng công cụ database, lưu chỗ độc lập rồi phục hồi vào database mới để kiểm. Muốn quay về image cũ, schema phải tương thích. Thêm trường mới trước khi bỏ cột mà bản cũ còn đọc.

Trên AWS hoặc Azure, xác định tài nguyên tính toán, mạng, lưu trữ và danh tính dịch vụ. EC2 (Elastic Compute Cloud — dịch vụ máy chủ ảo của Amazon) hoặc Azure VM (Virtual Machine — máy ảo chạy hệ điều hành khách) có thể chạy ứng dụng. S3 (Simple Storage Service — dịch vụ lưu trữ đối tượng của Amazon) hoặc Blob Storage giữ bản sao. Ghi vùng dữ liệu, quyền và nguồn chi phí lên sơ đồ. Có thể làm toàn bộ lab trên máy ảo cục bộ.

### Học liệu

- [Người mới · Thực hành dòng lệnh, quyền tệp và tiến trình trên Linux Journey.](https://linuxjourney.com/)
- [Người mới · Học image, container, volume và ứng dụng nhiều dịch vụ với Docker Docs.](https://docs.docker.com/get-started/)
- [Người mới · Đối chiếu phần tính toán, lưu trữ và mạng của Azure Fundamentals với sơ đồ cục bộ.](https://learn.microsoft.com/training/)
- [Đào sâu · Dùng bài shell và quản lý phiên bản của MIT (Massachusetts Institute of Technology — Viện Công nghệ Massachusetts) Missing Semester để tự động hóa kiểm tra phát hành.](https://missing.csail.mit.edu/)

### Bài thực hành

Tìm tiến trình và cổng API trên Linux, đọc log một yêu cầu, đóng gói ứng dụng và gắn volume cho database. Tạo một việc, thay cả hai container rồi kiểm dữ liệu. Dừng riêng API và so phản hồi proxy với log.

### Dự án

Dùng Compose triển khai Nginx, API và database trên Linux. Thêm pipeline kiểm thử, xây image theo commit, triển khai môi trường thử và kiểm đọc/ghi. Viết sổ vận hành cho khởi động, kiểm tra sức khỏe, log, quay lui và phục hồi dữ liệu mẫu.

**Tự học chuyên sâu**

Đánh dấu các điểm có thể lỗi trên đường đi yêu cầu. So p50, p95 và tỉ lệ lỗi dưới cùng tải trước/sau một thay đổi. Diễn tập đưa bản lỗi lên, quay lui và khôi phục vào volume mới. Đo thời gian phục hồi và xác định dữ liệu có thể mất từ bản sao gần nhất.

### Năng lực đầu ra

Tái tạo môi trường từ cấu hình, tìm lớp gây lỗi qua bằng chứng và bàn giao quy trình phát hành, phục hồi.

### Tự đánh giá

Nhờ người khác triển khai trên máy sạch theo sổ. Kiểm đọc/ghi và đủ dữ liệu sau phục hồi. Báo cáo tự học cần nêu tải, số mẫu, phân vị độ trễ, thời gian phục hồi và giới hạn phép đo.

### Học liệu giảng dạy

- Slide · Vẽ Trình duyệt → Nginx → API → Database. Đặt thẻ volume cạnh database rồi thay thẻ container.
- Lab · Tạo việc “Hẹn học”, ghi mã, thay container và tìm lại. Phục hồi bản sao vào volume trống rồi tìm lại theo mã.
- Quiz · Nếu ổ đĩa chứa cả volume và bản sao duy nhất hỏng thì sao? Cần bản sao nhất quán ở nơi độc lập. Kiểm tra bằng một lần phục hồi thử.

### Bước tiếp theo

Dùng môi trường triển khai cho dự án M10.

### Chữ viết tắt trong module

- API · Application Programming Interface — giao diện để chương trình gọi chức năng của nhau
- AWS · Amazon Web Services — nền tảng điện toán đám mây của Amazon
- CD · Continuous Delivery — chuyển giao liên tục, giữ phiên bản đã kiểm thử sẵn sàng phát hành
- CI · Continuous Integration — tích hợp liên tục, tự động kiểm tra thay đổi mã
- EC2 · Elastic Compute Cloud — dịch vụ máy chủ ảo của Amazon
- MIT · Massachusetts Institute of Technology — Viện Công nghệ Massachusetts
- S3 · Simple Storage Service — dịch vụ lưu trữ đối tượng của Amazon
- TLS · Transport Layer Security — giao thức bảo vệ kết nối khi truyền dữ liệu
- VM · Virtual Machine — máy ảo chạy hệ điều hành khách

## M10 · Các chủ đề chuyên sâu

Chuyên sâu · Nâng cao · Người mới 48 giờ · Tự học 60 giờ

### Mục tiêu học tập

Chọn một câu hỏi kiểm chứng được, xây nguyên mẫu, so với phương án cơ sở và nêu phạm vi áp dụng của kết luận.

### Kiến thức tiên quyết

M04 Cấu trúc dữ liệu và giải thuật

Sau M04, chọn một nhánh. Web và di động cần M08. Backend phân tán cần M06–M09. Kỹ thuật dữ liệu dùng M02 và M07. Khoa học dữ liệu và máy học cần M03 và kỹ năng xử lý dữ liệu ở M07. Với LLM (Large Language Model — mô hình ngôn ngữ lớn) và RAG (Retrieval-Augmented Generation — sinh câu trả lời có hỗ trợ truy xuất tài liệu), ôn vector ở M03, truy vấn ở M07 và API (Application Programming Interface — giao diện để chương trình gọi chức năng của nhau) ở M08. An ninh mạng cần M05, M06 và M08. Nghiên cứu MILP (Mixed-Integer Linear Programming — quy hoạch tuyến tính nguyên hỗn hợp) và LNS (Large Neighborhood Search — tìm kiếm lân cận lớn, sửa một nhóm quyết định của nghiệm đang có) dùng M03 và M04. Học thêm M09 nếu cần triển khai dịch vụ.

### Chủ đề

- Web và di động: giao diện, trạng thái, ngoại tuyến
- Backend và hệ phân tán: hàng đợi, thử lại, nhất quán
- Kỹ thuật dữ liệu: ETL (Extract, Transform, Load — trích xuất, biến đổi rồi nạp dữ liệu), chất lượng và chạy lại
- Khoa học dữ liệu và máy học: thống kê, chia tập và đánh giá
- LLM và RAG: truy xuất, dẫn nguồn và đánh giá
- An ninh mạng: mô hình đe dọa và phòng vệ
- Nghiên cứu: MILP, LNS và thí nghiệm tái lập

### Ghi chú kiến thức

Web và di động · Sau phần mềm, xây màn hình việc cần làm. Trên web, thử dùng hoàn toàn bằng bàn phím và đo thời gian hiện danh sách dài. Trên di động, lưu nháp và mở lại khi mất mạng. Nêu cách giải quyết khi hai thiết bị sửa cùng một việc.

Backend và hệ phân tán · Sau mạng, database và hạ tầng, đưa nhắc việc vào hàng đợi. Worker có thể xong việc nhưng dừng trước khi xác nhận, khiến thông điệp được giao lại. Dùng khóa nghiệp vụ ổn định cùng ràng buộc duy nhất. Nạp hai thông điệp cùng khóa rồi đếm kết quả.

Kỹ thuật dữ liệu · Nạp log hoàn tất việc vào bảng sự kiện rồi tổng hợp theo tuần. Chọn khóa để chạy lại một lô vẫn cho cùng số hàng. Theo dõi trùng, trường thiếu và sự kiện đến muộn. Bàn giao đầu vào, truy vấn, số hàng dự kiến và bảng tổng hợp.

Khoa học dữ liệu và máy học · Dự báo việc trễ hạn. Huấn luyện trên dữ liệu cũ và đánh giá ở giai đoạn sau. Chỉ dùng thông tin đã biết tại lúc dự báo. So với quy tắc cảnh báo khi gần hạn. Báo cáo precision, recall và chi phí cảnh báo nhầm.

LLM và RAG · Chia ghi chú thành đoạn có mã nguồn và số trang. Bộ truy xuất chọn đoạn bằng từ khóa hoặc độ tương đồng vector. Mô hình ngôn ngữ nhận câu hỏi cùng các đoạn để trả lời có dẫn chứng. Đánh giá riêng việc tìm đúng đoạn và việc bằng chứng hỗ trợ câu trả lời. Thêm câu hỏi ngoài tài liệu.

An ninh mạng · Vẽ ranh giới tin cậy quanh API và database. Ghi dữ liệu cần bảo vệ, người được đọc và tác động khi lộ. Cấp quyền tối thiểu, giữ bí mật ngoài Git, kiểm quyền từng hành động và kiểm bảng quyền bằng tài khoản mẫu. Nộp sơ đồ cùng kết quả test phòng vệ.

Nghiên cứu · Dùng biến nhị phân xᵢⱼ để giao việc j cho người i. Mỗi việc có một người và tải mỗi người bị giới hạn. Tối thiểu hóa tổng chi phí tuyến tính. LNS giữ một phần nghiệm khả thi, mở lại một nhóm quyết định rồi tìm cách sửa tốt hơn. Dùng bộ kiểm độc lập để phát hiện nghiệm rẻ nhưng vi phạm ràng buộc.

### Học liệu

- [Người mới · Học HTML (HyperText Markup Language — ngôn ngữ đánh dấu cấu trúc trang web) ngữ nghĩa, biểu mẫu và khả năng tiếp cận với MDN (Mozilla Developer Network — tên gốc của MDN Web Docs, bộ tài liệu phát triển web) Learn.](https://developer.mozilla.org/en-US/docs/Learn_web_development)
- [Người mới · Dựng màn hình đầu tiên và học lưu trữ cục bộ trong Android Basics with Compose.](https://developer.android.com/courses/android-basics-compose/course)
- [Đào sâu · Học sao chép và chịu lỗi ở MIT (Massachusetts Institute of Technology — Viện Công nghệ Massachusetts) 6.5840 để phân tích hàng đợi.](https://pdos.csail.mit.edu/6.5840/)
- [Đào sâu · Đọc Common pitfalls của scikit-learn và thiết kế phép kiểm rò rỉ dữ liệu.](https://scikit-learn.org/stable/common_pitfalls.html)
- [Đào sâu · Dùng Microsoft Learn để phân biệt bước truy xuất và bước sinh câu trả lời trong RAG.](https://learn.microsoft.com/en-us/azure/search/retrieval-augmented-generation-overview)
- [Đào sâu · Mô hình hóa bài phân công bằng quy hoạch nguyên hỗn hợp với Google OR-Tools.](https://developers.google.com/optimization/mip)

### Bài thực hành

Chọn nhánh, ghi câu hỏi, đầu vào, đầu ra và một chỉ số trước khi viết mã. Với RAG, tạo 12 câu hỏi từ năm tài liệu tự viết. Ghi đoạn đáp án cho tám câu và đánh dấu bốn câu thiếu bằng chứng. Đếm số lần truy xuất từ khóa tìm đúng đoạn trong ba kết quả đầu.

### Dự án

Xây một sản phẩm thuộc nhánh đã chọn. Ví dụ, chatbot RAG trả lời câu hỏi tiếng Việt từ tài liệu riêng, kèm mã đoạn và báo khi thiếu bằng chứng. Nộp câu hỏi có nhãn, bảng tách lỗi truy xuất và sinh câu trả lời, bản demo, hướng dẫn chạy lại và ba ví dụ có giải thích.

**Tự học chuyên sâu**

So lời giải tham lam, bộ giải MILP và LNS trên cùng bài toán, máy và thời hạn. Ghi trạng thái, nghiệm khả thi tốt nhất, cận nếu có, thời gian và phân bố qua nhiều seed. Tách dữ liệu chỉnh tham số khỏi dữ liệu đánh giá. Với RAG, thay đúng một yếu tố như độ dài đoạn rồi phân tích các câu đổi kết quả.

### Năng lực đầu ra

Có hồ sơ chuyên ngành gồm sản phẩm chạy được, tiêu chí, số đo, phân tích một thất bại và câu hỏi tiếp theo.

### Tự đánh giá

Người khác phải chạy được với đầu vào mới, tái tạo kết quả cơ sở và tìm thấy chứng cứ. Với RAG, báo cáo số câu có nguồn đúng trong top 3 trên tám câu có đáp án, số câu dẫn nguồn đúng và số lần từ chối đúng trên bốn câu ngoài tài liệu. Với tối ưu, kiểm ràng buộc mọi nghiệm và nêu ngân sách tính, số lượt chạy.

### Học liệu giảng dạy

- Slide · Đặt câu hỏi cạnh ba thẻ ghi chú. Khoanh mã thẻ có bằng chứng và viết câu trả lời ngắn kèm mã.
- Lab · Một người chọn thẻ, người kia chỉ trả lời từ thẻ đó. Thay thẻ liên quan bằng thẻ nhiễu và tìm bước xuất hiện lỗi.
- Quiz · Truy xuất đúng đoạn nhưng câu trả lời sai. Kiểm gì tiếp? Đối chiếu từng mệnh đề với đoạn đã cấp, rồi xem cách diễn giải và dẫn nguồn.

### Bước tiếp theo

Hoàn thiện dự án chuyên sâu, công bố báo cáo tái lập và dạy lại một buổi thực hành.

### Chữ viết tắt trong module

- API · Application Programming Interface — giao diện để chương trình gọi chức năng của nhau
- ETL · Extract, Transform, Load — trích xuất, biến đổi rồi nạp dữ liệu
- HTML · HyperText Markup Language — ngôn ngữ đánh dấu cấu trúc trang web
- LLM · Large Language Model — mô hình ngôn ngữ lớn
- LNS · Large Neighborhood Search — tìm kiếm lân cận lớn, sửa một nhóm quyết định của nghiệm đang có
- MDN · Mozilla Developer Network — tên gốc của MDN Web Docs, bộ tài liệu phát triển web
- MILP · Mixed-Integer Linear Programming — quy hoạch tuyến tính nguyên hỗn hợp
- MIT · Massachusetts Institute of Technology — Viện Công nghệ Massachusetts
- RAG · Retrieval-Augmented Generation — sinh câu trả lời có hỗ trợ truy xuất tài liệu
