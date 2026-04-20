package com.vector.ui.commons.dto.module;

import java.util.List;
import java.util.Map;

import org.springframework.web.multipart.MultipartFile;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class BulkDocImportDTO {

    private List<Long> tags;
    @NotNull
    private Map<String, String> fieldIdToNameMapping;
    @NotNull
    private MultipartFile file;
}
