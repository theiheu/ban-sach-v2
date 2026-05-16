const books = [
  {
    id: 1,
    slug: 'dac-nhan-tam',
    title: 'Đắc Nhân Tâm',
    author: 'Dale Carnegie',
    originalPrice: 120000,
    price: 84000, // 30% off
    category: 'Phát triển bản thân',
    description: 'Cuốn sách kinh điển về nghệ thuật giao tiếp và đối nhân xử thế, giúp bạn xây dựng mối quan hệ tốt đẹp và đạt được thành công trong cuộc sống.',
    coverImage: 'https://picsum.photos/seed/dac-nhan-tam/400/600',
    featured: true,
    pages: 320,
  },
  {
    id: 2,
    slug: 'thoi-quen-nguyen-tu',
    title: 'Thói Quen Nguyên Tử',
    author: 'James Clear',
    originalPrice: 180000,
    price: 126000, // 30% off
    category: 'Phát triển bản thân',
    description: 'Khám phá những phương pháp đơn giản nhưng hiệu quả để xây dựng thói quen tốt và loại bỏ thói quen xấu, từ đó đạt được những thay đổi lớn trong cuộc sống.',
    coverImage: 'https://picsum.photos/seed/thoi-quen-nguyen-tu/400/600',
    featured: true,
    pages: 352,
  },
  {
    id: 3,
    slug: 'cha-giau-cha-ngheo',
    title: 'Cha Giàu Cha Nghèo',
    author: 'Robert Kiyosaki',
    originalPrice: 150000,
    price: 97500, // 35% off
    category: 'Tài chính',
    description: 'Một cuốn sách thay đổi tư duy về tiền bạc, đầu tư và giáo dục tài chính, giúp bạn hiểu rõ sự khác biệt giữa tài sản và tiêu sản.',
    coverImage: 'https://picsum.photos/seed/cha-giau-cha-ngheo/400/600',
    featured: true,
    pages: 288,
  },
  {
    id: 4,
    slug: 'tuoi-tre-dang-gia-bao-nhieu',
    title: 'Tuổi Trẻ Đáng Giá Bao Nhiêu?',
    author: 'Rosie Nguyễn',
    originalPrice: 100000,
    price: 70000, // 30% off
    category: 'Phát triển bản thân',
    description: 'Cuốn sách truyền cảm hứng cho người trẻ về cách sống có ý nghĩa, khám phá bản thân và tận dụng tối đa quãng thời gian thanh xuân quý giá.',
    coverImage: 'https://picsum.photos/seed/tuoi-tre-dang-gia-bao-nhieu/400/600',
    featured: false,
    pages: 240,
  },
  {
    id: 5,
    slug: 'tony-buoi-sang-tren-duong-bang',
    title: 'Tony Buổi Sáng - Trên Đường Băng',
    author: 'Tony Buổi Sáng',
    originalPrice: 95000,
    price: 66500, // 30% off
    category: 'Kỹ năng sống',
    description: 'Tập hợp những bài viết hài hước, sâu sắc về kinh nghiệm sống, học tập và làm việc, giúp bạn có cái nhìn tích cực và động lực vươn lên.',
    coverImage: 'https://picsum.photos/seed/tony-buoi-sang-tren-duong-bang/400/600',
    featured: true,
    pages: 272,
  },
  {
    id: 6,
    slug: 'nghi-giau-lam-giau',
    title: 'Nghĩ Giàu Làm Giàu',
    author: 'Napoleon Hill',
    originalPrice: 130000,
    price: 78000, // 40% off
    category: 'Tài chính',
    description: 'Phân tích 13 nguyên tắc vàng để đạt được thành công và giàu có, dựa trên nghiên cứu về những người thành công nhất thế giới.',
    coverImage: 'https://picsum.photos/seed/nghi-giau-lam-giau/400/600',
    featured: false,
    pages: 304,
  },
  {
    id: 7,
    slug: 'suc-manh-cua-thoi-quen',
    title: 'Sức Mạnh Của Thói Quen',
    author: 'Charles Duhigg',
    originalPrice: 170000,
    price: 102000, // 40% off
    category: 'Tâm lý',
    description: 'Khám phá khoa học đằng sau thói quen, cách chúng hình thành và ảnh hưởng đến cuộc sống cá nhân, tổ chức và xã hội.',
    coverImage: 'https://picsum.photos/seed/suc-manh-cua-thoi-quen/400/600',
    featured: false,
    pages: 416,
  },
  {
    id: 8,
    slug: 'nguoi-giau-nhat-thanh-babylon',
    title: 'Người Giàu Nhất Thành Babylon',
    author: 'George S. Clason',
    originalPrice: 80000,
    price: 56000, // 30% off
    category: 'Tài chính',
    description: 'Những câu chuyện ngụ ngôn cổ xưa về các nguyên tắc tài chính cơ bản, giúp bạn quản lý tiền bạc hiệu quả và làm giàu bền vững.',
    coverImage: 'https://picsum.photos/seed/nguoi-giau-nhat-thanh-babylon/400/600',
    featured: false,
    pages: 192,
  },
  {
    id: 9,
    slug: 'tu-duy-nhanh-va-cham',
    title: 'Tư Duy Nhanh Và Chậm',
    author: 'Daniel Kahneman',
    originalPrice: 250000,
    price: 150000, // 40% off
    category: 'Tâm lý',
    description: 'Giải thích hai hệ thống tư duy chi phối cách chúng ta suy nghĩ và đưa ra quyết định, từ đó giúp bạn hiểu rõ hơn về bản thân và thế giới xung quanh.',
    coverImage: 'https://picsum.photos/seed/tu-duy-nhanh-va-cham/400/600',
    featured: true,
    pages: 608,
  },
  {
    id: 10,
    slug: 'bi-mat-tu-duy-trieu-phu',
    title: 'Bí Mật Tư Duy Triệu Phú',
    author: 'T. Harv Eker',
    originalPrice: 110000,
    price: 66000, // 40% off
    category: 'Tài chính',
    description: 'Phân tích sự khác biệt trong tư duy giữa người giàu và người nghèo, cung cấp các "tệp tin tài chính" để bạn thay đổi bản đồ tiền bạc của mình.',
    coverImage: 'https://picsum.photos/seed/bi-mat-tu-duy-trieu-phu/400/600',
    featured: false,
    pages: 224,
  },
  {
    id: 11,
    slug: 'phi-ly-tri',
    title: 'Phi Lý Trí',
    author: 'Dan Ariely',
    originalPrice: 160000,
    price: 96000, // 40% off
    category: 'Tâm lý',
    description: 'Khám phá những yếu tố phi lý trí ảnh hưởng đến các quyết định hàng ngày của chúng ta, từ đó giúp bạn hiểu rõ hơn về hành vi con người.',
    coverImage: 'https://picsum.photos/seed/phi-ly-tri/400/600',
    featured: false,
    pages: 336,
  },
  {
    id: 12,
    slug: 'hieu-ve-trai-tim',
    title: 'Hiểu Về Trái Tim',
    author: 'Minh Niệm',
    originalPrice: 120000,
    price: 72000, // 40% off
    category: 'Tâm lý',
    description: 'Cuốn sách mang đến những góc nhìn sâu sắc về các cung bậc cảm xúc, giúp bạn thấu hiểu và chữa lành những tổn thương trong tâm hồn.',
    coverImage: 'https://picsum.photos/seed/hieu-ve-trai-tim/400/600',
    featured: false,
    pages: 384,
  },
  {
    id: 13,
    slug: 'kheo-an-noi-se-co-duoc-thien-ha',
    title: 'Khéo Ăn Nói Sẽ Có Được Thiên Hạ',
    author: 'Trác Nhã',
    originalPrice: 90000,
    price: 54000, // 40% off
    category: 'Kỹ năng sống',
    description: 'Hướng dẫn cách giao tiếp thông minh, linh hoạt để tạo ấn tượng tốt, thuyết phục người khác và đạt được thành công trong mọi lĩnh vực.',
    coverImage: 'https://picsum.photos/seed/kheo-an-noi-se-co-duoc-thien-ha/400/600',
    featured: true,
    pages: 256,
  },
  {
    id: 14,
    slug: 'nghe-thuat-giao-tiep-de-thanh-cong',
    title: 'Nghệ Thuật Giao Tiếp Để Thành Công',
    author: 'Leil Lowndes',
    originalPrice: 140000,
    price: 84000, // 40% off
    category: 'Kỹ năng sống',
    description: 'Cung cấp 92 thủ thuật giao tiếp hiệu quả, giúp bạn tự tin hơn trong mọi tình huống xã hội và xây dựng mối quan hệ bền chặt.',
    coverImage: 'https://picsum.photos/seed/nghe-thuat-giao-tiep-de-thanh-cong/400/600',
    featured: false,
    pages: 368,
  },
  {
    id: 15,
    slug: 'tu-tot-den-vi-dai',
    title: 'Từ Tốt Đến Vĩ Đại',
    author: 'Jim Collins',
    originalPrice: 220000,
    price: 132000, // 40% off
    category: 'Kinh doanh',
    description: 'Nghiên cứu về các công ty đã chuyển mình từ "tốt" thành "vĩ đại", đúc kết những nguyên tắc cốt lõi để đạt được thành công bền vững.',
    coverImage: 'https://picsum.photos/seed/tu-tot-den-vi-dai/400/600',
    featured: false,
    pages: 384,
  },
  {
    id: 16,
    slug: 'bay-thoi-quen-cua-nguoi-thanh-dat',
    title: 'Bảy Thói Quen Của Người Thành Đạt',
    author: 'Stephen Covey',
    originalPrice: 190000,
    price: 114000, // 40% off
    category: 'Phát triển bản thân',
    description: 'Một hệ thống các nguyên tắc sống và làm việc hiệu quả, giúp bạn phát triển bản thân toàn diện và đạt được mục tiêu cá nhân, chuyên nghiệp.',
    coverImage: 'https://picsum.photos/seed/bay-thoi-quen-cua-nguoi-thanh-dat/400/600',
    featured: false,
    pages: 432,
  },
  {
    id: 17,
    slug: 'co-phieu-thuong-loi-nhuan-phi-thuong',
    title: 'Cổ Phiếu Thường, Lợi Nhuận Phi Thường',
    author: 'Philip A. Fisher',
    originalPrice: 200000,
    price: 120000, // 40% off
    category: 'Tài chính',
    description: 'Cuốn sách kinh điển về đầu tư chứng khoán, giới thiệu phương pháp "đầu tư tăng trưởng" và tầm quan trọng của việc nghiên cứu sâu về công ty.',
    coverImage: 'https://picsum.photos/seed/co-phieu-thuong-loi-nhuan-phi-thuong/400/600',
    featured: false,
    pages: 288,
  },
  {
    id: 18,
    slug: 'tam-ly-hoc-dam-dong',
    title: 'Tâm Lý Học Đám Đông',
    author: 'Gustave Le Bon',
    originalPrice: 100000,
    price: 60000, // 40% off
    category: 'Tâm lý',
    description: 'Phân tích hành vi, tư duy và cảm xúc của con người khi họ hòa mình vào đám đông, một tác phẩm kinh điển về tâm lý xã hội.',
    coverImage: 'https://picsum.photos/seed/tam-ly-hoc-dam-dong/400/600',
    featured: false,
    pages: 176,
  },
  {
    id: 19,
    slug: 'dung-bao-gio-di-an-mot-minh',
    title: 'Đừng Bao Giờ Đi Ăn Một Mình',
    author: 'Keith Ferrazzi',
    originalPrice: 150000,
    price: 90000, // 40% off
    category: 'Kỹ năng sống',
    description: 'Hướng dẫn xây dựng mạng lưới quan hệ chuyên nghiệp và cá nhân, biến những người quen thành bạn bè và đối tác tiềm năng.',
    coverImage: 'https://picsum.photos/seed/dung-bao-gio-di-an-mot-minh/400/600',
    featured: false,
    pages: 360,
  },
  {
    id: 20,
    slug: 'suc-manh-cua-su-im-lang',
    title: 'Sức Mạnh Của Sự Im Lặng',
    author: 'Susan Cain',
    originalPrice: 160000,
    price: 80000, // 50% off
    category: 'Phát triển bản thân',
    description: 'Khám phá giá trị và sức mạnh tiềm ẩn của những người hướng nội trong một thế giới đề cao sự hướng ngoại, khuyến khích sự cân bằng giữa hai thái cực.',
    coverImage: 'https://picsum.photos/seed/suc-manh-cua-su-im-lang/400/600',
    featured: false,
    pages: 352,
  },
];

/**
 * Retrieves a book by its slug.
 * @param {string} slug - The slug of the book to retrieve.
 * @returns {object | undefined} The book object if found, otherwise undefined.
 */
export const getBookBySlug = (slug) => {
  return books.find(book => book.slug === slug);
};

/**
 * Retrieves a list of books belonging to a specific category.
 * @param {string} category - The category name to filter by (case-insensitive).
 * @returns {Array<object>} An array of book objects in the specified category.
 */
export const getBooksByCategory = (category) => {
  const lowerCaseCat = category.toLowerCase();
  return books.filter(book => book.category.toLowerCase() === lowerCaseCat);
};

/**
 * Retrieves a list of all featured books.
 * @returns {Array<object>} An array of book objects that are marked as featured.
 */
export const getFeaturedBooks = () => {
  return books.filter(book => book.featured);
};

/**
 * Retrieves a unique list of all available categories.
 * @returns {Array<string>} An array of unique category names.
 */
export const getAllCategories = () => {
  const categories = new Set(books.map(book => book.category));
  return Array.from(categories);
};

/**
 * Formats a price number into a Vietnamese currency string (e.g., "123.456₫").
 * @param {number} price - The price to format.
 * @returns {string} The formatted price string.
 */
export const formatPrice = (price) => {
  const formatted = price.toLocaleString('vi-VN');
  return `${formatted}₫`;
};

/**
 * Searches for books by title or author.
 * @param {string} query - The search query string (case-insensitive, partial match).
 * @returns {Array<object>} An array of book objects matching the query.
 */
export const searchBooks = (query) => {
  const lowerCaseQuery = query.toLowerCase();
  return books.filter(book =>
    book.title.toLowerCase().includes(lowerCaseQuery) ||
    book.author.toLowerCase().includes(lowerCaseQuery)
  );
};