package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum RefType {

    // @formatter:off

    ORGANIZATION("org"),
    TEMPLATE("template"),
    DRAFT("draft");

    
    // @formatter:on

    private final String value;

    private RefType(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static RefType of(String value) {
        for (RefType type : RefType.values()) {
            if (type.getValue().equals(value)) {
                return type;
            }
        }

        return null;
    }
}
