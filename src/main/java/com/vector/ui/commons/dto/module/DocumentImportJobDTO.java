package com.vector.ui.commons.dto.module;

import java.util.Date;
import java.util.List;
import java.util.Map;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.enums.FileType;
import com.vector.ui.commons.enums.ImportStatus;

import lombok.Data;

@Data
public class DocumentImportJobDTO {
    @JsonProperty("id")
    private String id;

    @JsonProperty("orgId")
    private Long orgId;

    @JsonProperty("moduleId")
    private Long moduleId;

    @JsonProperty("fileName")
    private String fileName;

    @JsonProperty("totalDocuments")
    private int totalDocuments;

    @JsonProperty("totalSuccessDocuments")
    private volatile int totalSuccessDocuments;

    @JsonProperty("totalFailedDocuments")
    private int totalFailedDocuments;

    @JsonProperty("fileUrl")
    private String fileUrl;

    @JsonProperty("failedDocsFileUrl")
    private String failedDocsFileUrl;

    @JsonProperty("fileType")
    private FileType fileType;

    @JsonProperty("status")
    private ImportStatus status;

    @JsonProperty("tags")
    private List<Long> tags;

    @JsonProperty("fieldMappings")
    private Map<String, String> fieldMappings;

    @JsonProperty("createdBy")
    private Long createdBy;

    @JsonProperty("updatedBy")
    private Long updatedBy;

    @JsonProperty("createdAt")
    private Date createdAt;

    @JsonProperty("updatedAt")
    private Date updatedAt;
}
