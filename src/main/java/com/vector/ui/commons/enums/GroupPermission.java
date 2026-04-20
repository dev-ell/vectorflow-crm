package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum GroupPermission {
  // @formatter:off

    READ("r"),
    READ_WRITE("rw"),
    READ_WRITE_DELETE("rwd");

    // @formatter:on

  private final String value;

  private GroupPermission(String value) {
    this.value = value;
  }

  @JsonValue
  public String getValue() {
    return value;
  }

  @JsonCreator
  public static GroupPermission of(String value) {
    for (GroupPermission type : GroupPermission.values()) {
      if (type.getValue().equals(value)) {
        return type;
      }
    }

    return null;
  }
}
