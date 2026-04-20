package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum DistributionMethod {
  // @formatter:off

    LOAD_BALANCING(Name.LOAD_BALANCING),
    FIXED_STICKY(Name.FIXED_STICKY),
    ROUND_ROBIN(Name.ROUND_ROBIN);

    // @formatter:on

  private final String value;

  private DistributionMethod(String value) {
    this.value = value;
  }

  @JsonValue
  public String getValue() {
    return value;
  }

  @JsonCreator
  public static DistributionMethod of(String value) {
    for (DistributionMethod type : DistributionMethod.values()) {
      if (type.getValue().equals(value)) {
        return type;
      }
    }

    return null;
  }

  public static class Name {

    public static final String LOAD_BALANCING = "load_balancing";
    public static final String ROUND_ROBIN = "round_robin";
    public static final String FIXED_STICKY = "fixed_sticky";

  }
}
