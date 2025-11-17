import { normalizeFilename, normalizeReferenceName } from './normalize';

// Helper function để parse path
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

// Helper function để join path
function joinPath(...parts) {
  const filtered = parts.filter(p => p);
  if (filtered.length === 0) return '';
  if (filtered.length === 1) return filtered[0];
  
  // Normalize và join paths
  let result = filtered[0].replace(/[/\\]+$/, ''); // Remove trailing slashes
  for (let i = 1; i < filtered.length; i++) {
    const part = filtered[i].replace(/^[/\\]+/, '').replace(/[/\\]+$/, '');
    if (part) {
      result += '\\' + part;
    }
  }
  return result;
}

export async function filterImages(sourceFolder, targetFolder, referenceNames, copyMode, selectedExtensions) {
  const results = {
    copied: [],
    skipped: [],
    errors: [],
    totalFound: 0,
    totalCopied: 0,
    referenceMatched: {},
    referenceNotFound: []
  };

  try {
    // Tạo target folder nếu chưa có
    await window.electronAPI.ensureDir(targetFolder);

    // Lấy tất cả file trong source folder
    const allFiles = await window.electronAPI.readdirRecursive(sourceFolder);

    // Lọc chỉ các file ảnh có đuôi được chọn
    const imageFiles = allFiles.filter(file => {
      const pathObj = parsePath(file.name);
      const ext = pathObj.ext.toLowerCase();
      return selectedExtensions.includes(ext);
    });

    results.totalFound = imageFiles.length;

    // Tạo set tên file reference đã chuẩn hóa
    const referenceSetNameOnly = {}; // {normalized: original_name}
    const referenceSetWithExt = {}; // {normalized: original_name}

    // Mapping để theo dõi reference nào đã được tìm thấy
    const referenceMapping = {};

    for (const name of referenceNames) {
      const normalized = normalizeReferenceName(name);
      const pathObj = parsePath(name);
      const hasExt = pathObj.ext && pathObj.ext.length > 1;

      referenceMapping[normalized] = name;

      if (hasExt) {
        // Có đuôi: thêm vào set có đuôi
        referenceSetWithExt[normalized] = name;
      } else {
        // Không có đuôi: thêm vào set chỉ tên
        referenceSetNameOnly[normalized] = name;
      }
    }

    // Khởi tạo tracking cho tất cả reference
    for (const name of referenceNames) {
      results.referenceMatched[name] = [];
    }

    // Xử lý từng file ảnh
    for (const img of imageFiles) {
      const imgPath = parsePath(img.name);
      const imgNameNormalized = normalizeFilename(img.name, false);
      const imgNameWithExtNormalized = normalizeFilename(img.name, true);

      // Kiểm tra khớp
      let matches = false;
      let matchedReference = null;

      // Kiểm tra khớp với tên + đuôi (nếu reference có đuôi)
      if (referenceSetWithExt[imgNameWithExtNormalized]) {
        matches = true;
        matchedReference = referenceSetWithExt[imgNameWithExtNormalized];
      }

      // Kiểm tra khớp chỉ tên (nếu reference không có đuôi)
      if (referenceSetNameOnly[imgNameNormalized]) {
        matches = true;
        matchedReference = referenceSetNameOnly[imgNameNormalized];
      }

      // Quyết định copy
      const shouldCopy = copyMode ? matches : !matches;

      if (shouldCopy) {
        try {
          let targetPath = joinPath(targetFolder, img.name);

          // Nếu file đã tồn tại, thêm số vào tên
          let counter = 1;
          const baseName = imgPath.name;
          const ext = imgPath.ext;
          while (await window.electronAPI.fileExists(targetPath)) {
            const newName = `${baseName}_${counter}${ext}`;
            targetPath = joinPath(targetFolder, newName);
            counter++;
          }

          const copyResult = await window.electronAPI.copyFile(img.path, targetPath);
          if (copyResult.success) {
            const pathObj = parsePath(targetPath);
            results.copied.push({
              source: img.relativePath,
              target: pathObj.base,
              name: img.name,
              matchedReference: matchedReference
            });
            results.totalCopied++;

            // Ghi nhận reference đã được tìm thấy
            if (matchedReference && results.referenceMatched[matchedReference]) {
              results.referenceMatched[matchedReference].push(img.name);
            }
          } else {
            results.errors.push(`Lỗi khi copy ${img.name}: ${copyResult.error}`);
          }
        } catch (error) {
          results.errors.push(`Lỗi khi copy ${img.name}: ${error.message}`);
        }
      } else {
        results.skipped.push(img.name);
      }
    }

    // Tìm các reference không được tìm thấy
    for (const refName of referenceNames) {
      if (results.referenceMatched[refName] && results.referenceMatched[refName].length === 0) {
        results.referenceNotFound.push(refName);
      }
    }
  } catch (error) {
    results.errors.push(`Lỗi: ${error.message}`);
  }

  return results;
}

