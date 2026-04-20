package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum TagAction {

    // @formatter:off

    ADD("add"),
    REMOVE("remove");

    // @formatter:on

    private final String value;

    private TagAction(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static TagAction of(String value) {
        for (TagAction type : TagAction.values()) {
            if (type.getValue().equals(value)) {
                return type;
            }
        }

        return null;
    }
}
