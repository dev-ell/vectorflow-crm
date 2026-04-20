package com.vector.ui.commons.dto.module;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.module.data.ModuleDataDTO;

import lombok.Data;

@Data
public class DocumentImportRecordDTO {

    @JsonProperty("jobId")
    private String jobId;
    @JsonProperty("rowId")
    private Long rowId;
    @JsonProperty("documentId")
    private String documentId;
    @JsonProperty("moduleDocument")
    private ModuleDataDTO moduleDTO;
    @JsonProperty("errorMessage")
    private List<String> errorMessage;

}
