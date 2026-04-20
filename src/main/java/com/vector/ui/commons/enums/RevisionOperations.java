package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum RevisionOperations {

 // @formatter:off

    ADDED("added"),
    UPDATED("updated"),
    DELETED("deleted");
    
    // @formatter:on

    private final String value;

    private RevisionOperations(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static RevisionOperations of(String value) {
        for (RevisionOperations type : RevisionOperations.values()) {
            if (type.getValue().equals(value)) {
                return type;
            }
        }

        return null;
    }

}
