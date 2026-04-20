package com.vector.ui.commons.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

public enum FieldType {

    // @formatter:off

    SINGLE_LINE(Name.SINGLE_LINE),
    MULTI_LINE(Name.MULTI_LINE),

    EMAIL(Name.EMAIL),
    URL(Name.URL),
    MOBILE(Name.MOBILE),

    NUMERIC(Name.NUMBERIC),
    INTEGER(Name.INTEGER),
    DECIMAL(Name.DECIMAL),
    PERCENT(Name.PERCENT),
    CURRENCY(Name.CURRENCY),

    DATE(Name.DATE),
    DATE_TIME(Name.DATE_TIME),

    PICK_LIST(Name.PICK_LIST),
    MULTI_SELECT(Name.MULTI_SELECT),
    CHECKBOX(Name.CHECKBOX),

    LOOKUP(Name.LOOKUP),
    MULTI_SECLECT_LOOKUP(Name.MULTI_SECLECT_LOOKUP),

    USER(Name.USER),

    FILE_UPLOAD(Name.FILE_UPLOAD),
    IMAGE_UPLOAD(Name.IMAGE_UPLOAD);

    // @formatter:on

    private final String value;

    private FieldType(String value) {
        this.value = value;
    }

    @JsonValue
    public String getValue() {
        return value;
    }

    @JsonCreator
    public static FieldType of(String value) {
        for (FieldType fieldType : FieldType.values()) {
            if (fieldType.getValue().equals(value)) {
                return fieldType;
            }
        }

        return null;
    }

    public static class Name {

        public static final String SINGLE_LINE = "single_line";
        public static final String MULTI_LINE = "multi_line";

        public static final String EMAIL = "email";
        public static final String MOBILE = "mobile";
        public static final String URL = "url";

        public static final String NUMBERIC = "number";
        public static final String INTEGER = "integer";
        public static final String DECIMAL = "decimal";

        public static final String PERCENT = "percent";
        public static final String CURRENCY = "currency";

        public static final String DATE = "date";
        public static final String DATE_TIME = "date_time";

        public static final String PICK_LIST = "pick_list";
        public static final String MULTI_SELECT = "multi_select";
        public static final String CHECKBOX = "checkbox";

        public static final String LOOKUP = "lookup";
        public static final String MULTI_SECLECT_LOOKUP = "multi_select_lookup";

        public static final String USER = "user";

        public static final String FILE_UPLOAD = "file_upload";
        public static final String IMAGE_UPLOAD = "image_upload";

    }
}
