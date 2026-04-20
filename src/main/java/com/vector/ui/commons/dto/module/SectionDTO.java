package com.vector.ui.commons.dto.module;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.BaseDTO;
import com.vector.ui.commons.module.field.SectionConf;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
@JsonIgnoreProperties(ignoreUnknown = true)
public class SectionDTO extends BaseDTO {

    @JsonProperty("layoutId")
    private Long layoutId;

    @JsonProperty("virtualId")
    private String virtualId;

    @JsonProperty("label")
    private String label;

    @JsonProperty("position")
    private Integer position;

    @JsonProperty("sectionConf")
    private SectionConf sectionConf;

    @JsonProperty("opType")
    private String opType;

    @JsonProperty("moduleId")
    private Long moduleId;

}
