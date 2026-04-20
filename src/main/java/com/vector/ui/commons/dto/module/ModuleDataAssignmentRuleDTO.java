package com.vector.ui.commons.dto.module;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.BaseDTO;
import com.vector.ui.commons.dto.query.CriteriaDetails;
import com.vector.ui.commons.module.distribution.DistributionTechnique;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@EqualsAndHashCode(callSuper = false)
@JsonIgnoreProperties(ignoreUnknown = true)
public class ModuleDataAssignmentRuleDTO extends BaseDTO {

  @JsonProperty("label")
  private String label;

  @JsonProperty("moduleId")
  private Long moduleId;

  @JsonProperty("description")
  private String description;

  @JsonProperty("status")
  private Boolean status;

  @JsonProperty("position")
  private Long position;

  @JsonProperty("recordMatchingCriterias")
  private List<CriteriaDetails> recordMatchingCriterias;

  @JsonProperty("assigneeCriterias")
  private List<CriteriaDetails> assigneeCriterias;

  @JsonProperty("allAssigneesSelected")
  private Boolean allAssigneesSelected = false;

  @JsonProperty("assignmentRuleMembers")
  private List<ModuleDataAccessGroupMemberDTO> assignmentRuleMembers;

  @JsonProperty("primaryAssignmentTechnique")
  private DistributionTechnique primaryAssignmentTechnique;

  @JsonProperty("secondaryAssignmentTechnique")
  private DistributionTechnique secondaryAssignmentTechnique;

}
