package com.vector.ui.commons.dto.module;

import java.util.Date;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.enums.RevisionOperations;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@EqualsAndHashCode(callSuper = false)
public class TemplateAuditLogDTO {

    private Long id;

    @JsonProperty("entityId")
    private Long entityId;

    @JsonProperty("templateId")
    private Long templateId;

    @JsonProperty("entityName")
    private String entityName;

    @JsonProperty("fieldName")
    private String fieldName;

    @JsonProperty("oldValue")
    private String oldValue;

    @JsonProperty("newValue")
    private String newValue;

    @JsonProperty("opType")
    private RevisionOperations operationType;

    @JsonProperty("updatedAt")
    protected Date updatedAt;

    @JsonProperty("updatedBy")
    private Long updatedBy;
}
