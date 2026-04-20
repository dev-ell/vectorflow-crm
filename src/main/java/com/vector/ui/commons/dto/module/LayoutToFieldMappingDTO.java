package com.vector.ui.commons.dto.module;

import java.util.List;
import java.util.Map;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.BaseDTO;
import com.vector.ui.commons.enums.FieldPermissionType;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
public class LayoutToFieldMappingDTO extends BaseDTO {

    @JsonProperty("layoutId")
    private Long layoutId;

    @JsonProperty("sectionId")
    private Long sectionId;

    @JsonProperty("virtualSectionId")
    private String virtualSectionId;

    @JsonProperty("fieldId")
    private Long fieldId;

    @JsonProperty("virtualFieldId")
    private String virtualFieldId;

    @JsonProperty("position")
    private Integer position;

    @JsonProperty("permissions")
    private Map<FieldPermissionType, List<Long>> permissions;

    @JsonProperty("isMandatory")
    private Boolean isMandatory;

}
