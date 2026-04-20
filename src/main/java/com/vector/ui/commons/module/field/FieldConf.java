package com.vector.ui.commons.module.field;

import com.fasterxml.jackson.annotation.JsonSubTypes;
import com.fasterxml.jackson.annotation.JsonTypeInfo;
import com.vector.ui.commons.enums.FieldType;

import lombok.ToString;

@ToString
@JsonTypeInfo(use = JsonTypeInfo.Id.NAME, include = JsonTypeInfo.As.EXISTING_PROPERTY, property = "type", visible = true)
@JsonSubTypes({
// @formatter:off
    @JsonSubTypes.Type(value = SingleLineFieldConf.class, name = FieldType.Name.SINGLE_LINE),
    @JsonSubTypes.Type(value = MultiLineFieldConf.class, name = FieldType.Name.MULTI_LINE),
    @JsonSubTypes.Type(value = EmailFieldConf.class, name = FieldType.Name.EMAIL),
    @JsonSubTypes.Type(value = UrlFieldConf.class, name = FieldType.Name.URL),
    @JsonSubTypes.Type(value = MobileFieldConf.class, name = FieldType.Name.MOBILE),
    @JsonSubTypes.Type(value = IntegerFieldConf.class, name = FieldType.Name.INTEGER),
    @JsonSubTypes.Type(value = PercentFieldConf.class, name = FieldType.Name.PERCENT),
    @JsonSubTypes.Type(value = DecimalFieldConf.class, name = FieldType.Name.DECIMAL),
    @JsonSubTypes.Type(value = CurrencyFieldConf.class, name = FieldType.Name.CURRENCY),
    @JsonSubTypes.Type(value = DateFieldConf.class, name = FieldType.Name.DATE),
    @JsonSubTypes.Type(value = DateTimeFieldConf.class, name = FieldType.Name.DATE_TIME),
    @JsonSubTypes.Type(value = PickListFieldConf.class, name = FieldType.Name.PICK_LIST),
    @JsonSubTypes.Type(value = MultiSelectFieldConf.class, name = FieldType.Name.MULTI_SELECT),
    @JsonSubTypes.Type(value = CheckboxFieldConf.class, name = FieldType.Name.CHECKBOX),
    @JsonSubTypes.Type(value = FileUploadFieldConf.class, name = FieldType.Name.FILE_UPLOAD)
})
// @formatter:on

public abstract class FieldConf {

    protected final String type;

    protected FieldConf(String fieldType) {
        this.type = fieldType;
    }

    public String getType() {
        return type;
    }

    public abstract boolean isValid(Object value);

    public abstract Object transformTo(Object value);
}
