package com.vector.ui.commons.dto.module;

import java.util.List;
import java.util.Map;

import org.springframework.web.multipart.MultipartFile;

import lombok.Data;

@Data
public class BulkDocImportDTO {

    private List<Long> tags;
    private Map<String, String> fieldIdToNameMapping;
    private MultipartFile file;
}
