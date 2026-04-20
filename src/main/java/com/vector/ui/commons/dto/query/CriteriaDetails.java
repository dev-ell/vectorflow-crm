package com.vector.ui.commons.dto.query;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.enums.OperatorType;

import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class CriteriaDetails {

  // Field on which the filter or criteria is defined
  @JsonProperty("fieldVirtualIdentifier")
  private String fieldVirtualIdentifier;

  //Operator that will be applicable between field and its value
  @JsonProperty("operator")
  private OperatorType operator;

  //Value of field on whic criteria will be defined a
  @JsonProperty("fieldValue")
  private Object fieldValue;

  //AND or OR condition that will be applicable between two criterias or filters.
  @JsonProperty("condition")
  private String condition;
}
