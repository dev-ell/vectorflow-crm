package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum MemberReferenceType {

  // @formatter:off

    MODULE_DATA_ASSIGNMENT_RULE("module_data_assignment_rule"),
    MODULE_DATA_GROUP("module_data_access_group");

    // @formatter:on

  private final String value;

  private MemberReferenceType(String value) {
    this.value = value;
  }

  @JsonValue
  public String getValue() {
    return value;
  }

  @JsonCreator
  public static MemberReferenceType of(String value) {
    for (MemberReferenceType type : MemberReferenceType.values()) {
      if (type.getValue().equals(value)) {
        return type;
      }
    }

    return null;
  }

}
