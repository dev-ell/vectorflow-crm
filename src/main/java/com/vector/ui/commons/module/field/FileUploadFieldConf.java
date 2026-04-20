package com.vector.ui.commons.module.field;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

import com.vector.ui.commons.dto.query.FileMetaData;
import com.vector.ui.commons.dto.query.FileSize;
import com.vector.ui.commons.enums.FieldType.Name;
import com.vector.ui.commons.enums.FileSizeUnit;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@EqualsAndHashCode(callSuper = false)
@ToString(callSuper = true)
public class FileUploadFieldConf extends ArrayFieldConf {

    private FileSize minSize;
    private FileSize maxSize;

    private List<String> allowedExtension;

    public FileUploadFieldConf() {
        super(Name.FILE_UPLOAD);
    }

    @Override
    public boolean isValid(Object value) {
        if (!super.isValid(value)) {
            return false;
        }

        if (isMultipleEntriesAllowed()) {
            return validateMultipleEntries(value);
        }

        return isValidFile(value);
    }

    @Override
    public Object transformTo(Object value) {
        if (isMultipleEntriesAllowed()) {
            return transformMultipleValues(value);
        }
        return value;
    }

    private boolean validateMultipleEntries(Object value) {
        for (Object val : castToList(value)) {
            if (!isValidFile(val)) {
                return false;
            }
        }

        return true;
    }

    private boolean isValidFile(Object value) {
        FileMetaData val = (FileMetaData) value;
        Long fileSize = val.getFileSize();

        if (maxSize.getUnit().equals(FileSizeUnit.MB)) {
            if (fileSize / (1024 * 1024) > maxSize.getSize()) {
                return Boolean.FALSE;
            }
        } else {
            if (fileSize / 1024 > maxSize.getSize()) {
                return Boolean.FALSE;
            }
        }

        if (minSize.getUnit().equals(FileSizeUnit.MB)) {
            if (fileSize / (1024 * 1024) < minSize.getSize()) {
                return Boolean.FALSE;
            }
        } else {
            if (fileSize / 1024 < minSize.getSize()) {
                return Boolean.FALSE;
            }
        }

        return (validateFileExtension(getFileExtensionFromS3Url(val.getFileName())));
    }

    private Boolean validateFileExtension(String extension) {
        Map<String, List<String>> fileExtensions = new HashMap<>();
        fileExtensions.put("pdf", Arrays.asList("pdf"));
        fileExtensions.put("doc", Arrays.asList("doc", "docx"));
        fileExtensions.put("excel", Arrays.asList("xls", "xlsx"));
        fileExtensions.put("image", Arrays.asList("jpg", "jpeg", "png"));
        fileExtensions.put("ppt", Arrays.asList("ppt", "pptx"));
        fileExtensions.put("audio", Arrays.asList("mp3"));
        fileExtensions.put("video", Arrays.asList("mp4"));

        for (String ext : allowedExtension) {
            if (fileExtensions.get(ext).contains(extension)) {
                return Boolean.TRUE;
            }
        }

        return Boolean.FALSE;
    }

    private String getFileExtensionFromS3Url(String s3Url) {
        int dotIndex = s3Url.lastIndexOf('.');
        if (dotIndex > 0 && dotIndex < s3Url.length() - 1) {
            return s3Url.substring(dotIndex + 1);
        }

        return null; // No file extension found
    }

    private Object transformMultipleValues(Object value) {
        List<Object> obj = new ArrayList<>();
        for (Object val : castToList(value)) {
            if (Objects.nonNull(val)) {
                obj.add(val);
            }
        }
        return obj;
    }
}
