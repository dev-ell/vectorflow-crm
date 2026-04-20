package com.vector.ui.commons.dto.module.render;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.BaseDTO;
import com.vector.ui.commons.dto.module.FieldDTO;
import com.vector.ui.commons.module.field.SectionConf;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
public class SectionRenderDTO extends BaseDTO {

    @JsonProperty("layoutId")
    private Long layoutId;

    @JsonProperty("label")
    private String label;

    @JsonProperty("position")
    private Integer position;

    @JsonProperty("sectionConf")
    private SectionConf sectionConf;

    @JsonProperty("virtualId")
    private String virtualId;

    @JsonProperty("opType")
    private String opType;

    @JsonProperty("fields")
    private List<FieldDTO> fields;

    @JsonProperty("moduleId")
    private Long moduleId;
}
