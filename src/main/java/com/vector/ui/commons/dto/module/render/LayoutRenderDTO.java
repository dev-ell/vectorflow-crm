package com.vector.ui.commons.dto.module.render;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.BaseDTO;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
public class LayoutRenderDTO extends BaseDTO {

    @JsonProperty("moduleId")
    private Long moduleId;

    @JsonProperty("cloneLayoutId")
    private Long cloneLayoutId;

    @JsonProperty("label")
    private String label;

    @JsonProperty("sharedToRoles")
    private List<Long> sharedToRoles;

    @JsonProperty("mandatoryFields")
    private List<Long> mandatoryFields;

    @JsonProperty("description")
    private String description;

    @JsonProperty("isActive")
    private Boolean isActive;

    @JsonProperty("sections")
    private List<SectionRenderDTO> sections;
}
