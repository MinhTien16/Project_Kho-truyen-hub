/**
 * Hàm format ngày tháng sang dạng DD/MM/YYYY
 */
export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('vi-VN', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

/**
 * Hàm format số lượt xem (VD: 1500 -> 1.5K)
 */
export const formatViews = (num) => {
  if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + 'M';
  if (num >= 1_000) return (num / 1_000).toFixed(1) + 'K';
  return num.toString();
};

/**
 * Hàm rút gọn chuỗi (VD: "Đây là một chuỗi rất dài..." -> "Đây là một...")
 */
export const truncateText = (text, maxLength = 100) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};
