package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum FileSizeUnit {

 // @formatter:off

    KB("KB"),
    MB("MB");
    
    // @formatter:on

    private final String value;

    private FileSizeUnit(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static FileSizeUnit of(String value) {
        for (FileSizeUnit type : FileSizeUnit.values()) {
            if (type.getValue().equals(value)) {
                return type;
            }
        }

        return null;
    }

}
