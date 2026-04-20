package com.vector.ui.dto;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

// TODO: Delete this after completion of CLM-649
@Data
@AllArgsConstructor
@NoArgsConstructor
public class TemplateObject {

    @JsonProperty("templates")
    public List<TemplateDTO> templates;

    @JsonProperty("totalTemplatesCount")
    public Long totalTemplatesCount;
}
