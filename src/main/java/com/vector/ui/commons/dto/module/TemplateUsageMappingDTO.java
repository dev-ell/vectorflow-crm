package com.vector.ui.commons.dto.module;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
@JsonIgnoreProperties(ignoreUnknown = true)
public class TemplateUsageMappingDTO {

  private Long id;

  @JsonProperty("orgId")
  private Long orgId;

  @JsonProperty("templateId")
  private Long templateId;

}
