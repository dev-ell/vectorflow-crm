package com.vector.ui.commons.dto.module;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class FieldDependencyConfDTO {

  private Long id;

  @JsonProperty("fieldDependencyId")
  private Long fieldDependencyId;

  @JsonProperty("parentFieldValue")
  private String parentFieldValue;

  @JsonProperty("childFieldValues")
  private List<String> childFieldValues;

}
