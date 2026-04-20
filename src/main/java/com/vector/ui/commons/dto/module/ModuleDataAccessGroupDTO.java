package com.vector.ui.commons.dto.module;

import java.util.List;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.dto.query.CriteriaDetails;
import com.vector.ui.commons.enums.GroupPermission;

import lombok.Data;

@Data
public class ModuleDataAccessGroupDTO {

  @JsonProperty("id")
  private Long id;

  @JsonProperty("org_id")
  private Long orgId;

  @JsonProperty("moduleId")
  private Long moduleId;

  @JsonProperty("label")
  private String label;

  @JsonProperty("description")
  private String description;

  @JsonProperty("subordinates")
  private Boolean subordinates = false;

  protected Boolean isDeleted = false;

  @JsonProperty("permission")
  private GroupPermission permission;

  @JsonProperty("groupMembers")
  private List<ModuleDataAccessGroupMemberDTO> groupMembers;

  @JsonProperty("criterias")
  private List<CriteriaDetails> criterias;

  @JsonProperty("allUsersIncluded")
  private Boolean allUsersIncluded = false;

}
