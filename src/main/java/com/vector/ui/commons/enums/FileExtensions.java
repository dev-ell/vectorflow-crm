package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum FileExtensions {

    // @formatter:off

    PDF("pdf"),
    DOC("doc"),
    EXCEL("excel"),
    PPT("ppt"),
    IMAGE("image"),
    AUDIO("audio"),
    VIDEO("video");

    // @formatter:on

    private final String value;

    private FileExtensions(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static FileExtensions of(String value) {
        for (FileExtensions type : FileExtensions.values()) {
            if (type.getValue().equals(value)) {
                return type;
            }
        }

        return null;
    }
}
