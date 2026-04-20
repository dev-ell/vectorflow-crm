package com.vector.ui.commons.dto.module;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
public class PageLayoutDTO {

    @JsonProperty("moduleId")
    private Long moduleId;

    @JsonProperty("layoutInfo")
    private LayoutDTO layout;

    @JsonProperty("sectionInfo")
    private List<SectionDTO> sections;

    @JsonProperty("fieldInfo")
    private List<FieldDTO> fields;

    @JsonProperty("mappingsInfo")
    private List<LayoutToFieldMappingDTO> layoutToFieldMappings;

    @JsonProperty("modulesInfo")
    private List<AssociatedModuleSectionMapping> modulesInfo;

}
