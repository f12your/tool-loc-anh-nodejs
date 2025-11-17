// Helper function để parse path (không dùng require trong browser)
function parsePath(filepath) {
  const lastSlash = Math.max(filepath.lastIndexOf('/'), filepath.lastIndexOf('\\'));
  const filename = lastSlash >= 0 ? filepath.substring(lastSlash + 1) : filepath;
  const lastDot = filename.lastIndexOf('.');
  
  if (lastDot < 0) {
    return {
      name: filename,
      ext: '',
      base: filename
    };
  }
  
  return {
    name: filename.substring(0, lastDot),
    ext: filename.substring(lastDot),
    base: filename
  };
}

// Chuẩn hóa tên file: loại bỏ dấu, ký tự đặc biệt, chuyển về chữ thường
export function normalizeFilename(filename, includeExt = false) {
  const pathObj = parsePath(filename);
  const nameWithoutExt = pathObj.name;
  const ext = includeExt ? pathObj.ext.toLowerCase() : '';

  // Loại bỏ dấu tiếng Việt
  const noAccents = removeVietnameseAccents(nameWithoutExt);

  // Loại bỏ ký tự đặc biệt, chỉ giữ chữ, số và khoảng trắng
  const cleaned = noAccents.replace(/[^a-zA-Z0-9\s]/g, '');

  // Loại bỏ khoảng trắng thừa và chuyển về chữ thường
  const normalized = cleaned.split(/\s+/).filter(s => s).join(' ').toLowerCase();

  // Nếu có đuôi, chuẩn hóa đuôi
  if (includeExt && ext) {
    const extNormalized = ext.replace(/^\./, '').toLowerCase();
    return normalized ? `${normalized}.${extNormalized}` : extNormalized;
  }

  return normalized;
}

// Chuẩn hóa tên file tham chiếu: xử lý cả trường hợp có đuôi và không có đuôi
export function normalizeReferenceName(refName) {
  const pathObj = parsePath(refName);
  const hasExt = pathObj.ext && pathObj.ext.length > 1;

  if (hasExt) {
    // Có đuôi: chuẩn hóa cả tên và đuôi
    return normalizeFilename(refName, true);
  } else {
    // Không có đuôi: chỉ chuẩn hóa tên
    return normalizeFilename(refName, false);
  }
}

// Loại bỏ dấu tiếng Việt
function removeVietnameseAccents(str) {
  const accents = {
    'à': 'a', 'á': 'a', 'ạ': 'a', 'ả': 'a', 'ã': 'a',
    'â': 'a', 'ầ': 'a', 'ấ': 'a', 'ậ': 'a', 'ẩ': 'a', 'ẫ': 'a',
    'ă': 'a', 'ằ': 'a', 'ắ': 'a', 'ặ': 'a', 'ẳ': 'a', 'ẵ': 'a',
    'è': 'e', 'é': 'e', 'ẹ': 'e', 'ẻ': 'e', 'ẽ': 'e',
    'ê': 'e', 'ề': 'e', 'ế': 'e', 'ệ': 'e', 'ể': 'e', 'ễ': 'e',
    'ì': 'i', 'í': 'i', 'ị': 'i', 'ỉ': 'i', 'ĩ': 'i',
    'ò': 'o', 'ó': 'o', 'ọ': 'o', 'ỏ': 'o', 'õ': 'o',
    'ô': 'o', 'ồ': 'o', 'ố': 'o', 'ộ': 'o', 'ổ': 'o', 'ỗ': 'o',
    'ơ': 'o', 'ờ': 'o', 'ớ': 'o', 'ợ': 'o', 'ở': 'o', 'ỡ': 'o',
    'ù': 'u', 'ú': 'u', 'ụ': 'u', 'ủ': 'u', 'ũ': 'u',
    'ư': 'u', 'ừ': 'u', 'ứ': 'u', 'ự': 'u', 'ử': 'u', 'ữ': 'u',
    'ỳ': 'y', 'ý': 'y', 'ỵ': 'y', 'ỷ': 'y', 'ỹ': 'y',
    'đ': 'd',
    'À': 'A', 'Á': 'A', 'Ạ': 'A', 'Ả': 'A', 'Ã': 'A',
    'Â': 'A', 'Ầ': 'A', 'Ấ': 'A', 'Ậ': 'A', 'Ẩ': 'A', 'Ẫ': 'A',
    'Ă': 'A', 'Ằ': 'A', 'Ắ': 'A', 'Ặ': 'A', 'Ẳ': 'A', 'Ẵ': 'A',
    'È': 'E', 'É': 'E', 'Ẹ': 'E', 'Ẻ': 'E', 'Ẽ': 'E',
    'Ê': 'E', 'Ề': 'E', 'Ế': 'E', 'Ệ': 'E', 'Ể': 'E', 'Ễ': 'E',
    'Ì': 'I', 'Í': 'I', 'Ị': 'I', 'Ỉ': 'I', 'Ĩ': 'I',
    'Ò': 'O', 'Ó': 'O', 'Ọ': 'O', 'Ỏ': 'O', 'Õ': 'O',
    'Ô': 'O', 'Ồ': 'O', 'Ố': 'O', 'Ộ': 'O', 'Ổ': 'O', 'Ỗ': 'O',
    'Ơ': 'O', 'Ờ': 'O', 'Ớ': 'O', 'Ợ': 'O', 'Ở': 'O', 'Ỡ': 'O',
    'Ù': 'U', 'Ú': 'U', 'Ụ': 'U', 'Ủ': 'U', 'Ũ': 'U',
    'Ư': 'U', 'Ừ': 'U', 'Ứ': 'U', 'Ự': 'U', 'Ử': 'U', 'Ữ': 'U',
    'Ỳ': 'Y', 'Ý': 'Y', 'Ỵ': 'Y', 'Ỷ': 'Y', 'Ỹ': 'Y',
    'Đ': 'D'
  };

  return str.split('').map(char => accents[char] || char).join('');
}

