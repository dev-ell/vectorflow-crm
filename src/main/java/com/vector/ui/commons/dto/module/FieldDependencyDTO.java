package com.vector.ui.commons.dto.module;

import java.util.Date;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = false)
@JsonIgnoreProperties(ignoreUnknown = true)
public class FieldDependencyDTO {

  private Long id;

  @JsonProperty("layoutId")
  private Long layoutId;

  @JsonProperty("parentFieldId")
  private Long parentFieldId;

  @JsonProperty("childFieldId")
  private Long childFieldId;

  @JsonProperty("fieldDependencyConf")
  private List<FieldDependencyConfDTO> fieldDependencyConf;

  protected Boolean status = Boolean.TRUE;

  protected Long updatedBy;

  protected Date createdAt;

  protected Date updatedAt;

}
