package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum MetaType {

    // @formatter:off

    STRING("string"),
    NUMBER("number"),
    BOOLEAN("boolean"),
    DATE("date");

    // @formatter:on

    private final String value;

    private MetaType(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static MetaType of(String value) {
        for (MetaType type : MetaType.values()) {
            if (type.getValue().equals(value)) {
                return type;
            }
        }

        return null;
    }
}
