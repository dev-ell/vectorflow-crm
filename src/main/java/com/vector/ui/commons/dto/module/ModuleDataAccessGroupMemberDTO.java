package com.vector.ui.commons.dto.module;

import java.util.Objects;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.vector.ui.commons.enums.GroupMemberType;

import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class ModuleDataAccessGroupMemberDTO {

  @JsonProperty("id")
  private Long id;

  @JsonProperty("groupId")
  private Long groupId;

  @JsonProperty("ruleId")
  private Long ruleId;

  @JsonProperty("memberId")
  private Long memberId;

  @JsonProperty("memberType")
  private GroupMemberType memberType;

  @Override
  public boolean equals(Object obj) {
    if (this == obj) {
      return true;
    }

    if (!super.equals(obj)) {
      return false;
    }

    if (getClass() != obj.getClass()) {
      return false;
    }

    ModuleDataAccessGroupMemberDTO other = (ModuleDataAccessGroupMemberDTO) obj;
    return Objects.equals(id, other.id);
  }

  @Override
  public int hashCode() {
    return Objects.hashCode(id);
  }

}
