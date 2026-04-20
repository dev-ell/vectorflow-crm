package com.vector.ui.commons.dto.module.data;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@EqualsAndHashCode(callSuper = false)
@NoArgsConstructor
public class MassModuleConvertDTO {

  @JsonProperty("sourceModuleId")
  private Long sourceModuleId;

  @JsonProperty("targetModuleId")
  private Long targetModuleId;

  @JsonProperty("documentIdsToConvert")
  private List<String> documentIdsToConvert;

}
