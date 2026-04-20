package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum FieldPermissionType {

    // @formatter:off

    HIDE("h"),
    READ("r"),
    READ_WRITE("rw");

    // @formatter:on

    private final String value;

    private FieldPermissionType(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static FieldPermissionType of(String value) {
        for (FieldPermissionType type : FieldPermissionType.values()) {
            if (type.getValue().equals(value)) {
                return type;
            }
        }

        return null;
    }
}
