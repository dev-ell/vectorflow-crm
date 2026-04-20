package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum GroupMemberType {

  // @formatter:off

    USER("user"),
    ROLE("role"),
    GROUP("group");

    // @formatter:on

  private final String value;

  private GroupMemberType(String value) {
    this.value = value;
  }

  @JsonValue
  public String getValue() {
    return value;
  }

  @JsonCreator
  public static GroupMemberType of(String value) {
    for (GroupMemberType type : GroupMemberType.values()) {
      if (type.getValue().equals(value)) {
        return type;
      }
    }

    return null;
  }

}
