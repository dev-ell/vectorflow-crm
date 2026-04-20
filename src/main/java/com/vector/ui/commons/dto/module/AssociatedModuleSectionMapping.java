package com.vector.ui.commons.dto.module;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class AssociatedModuleSectionMapping {

    @JsonProperty("moduleId")
    private Long moduleId;

    @JsonProperty("moduleFields")
    private List<FieldDTO> fields;

    @JsonProperty("sectionId")
    private Long sectionId;

    @JsonProperty("virtualSectionId")
    private String virtualSectionId;

}
