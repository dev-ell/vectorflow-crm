package com.vector.ui.commons.module.field;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.regex.Pattern;

import com.vector.ui.commons.enums.FieldType.Name;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@EqualsAndHashCode(callSuper = false)
@ToString(callSuper = true)
public class UrlFieldConf extends ArrayFieldConf {

    private int maxLength;
    private String userRegex;

    private String systemRegex = "^(https?|ftp|file)://[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]";

    public UrlFieldConf() {
        super(Name.URL);
    }

    @Override
    public boolean isValid(Object value) {
        if (!super.isValid(value)) {
            return false;
        }

        if (isMultipleEntriesAllowed()) {
            return validateMultipleEntries(value);
        }

        return isValidUrl(value);
    }

    @Override
    public Object transformTo(Object value) {
        if (isMultipleEntriesAllowed()) {
            return transformMultipleValues(value);
        }
        return value;
    }

    private boolean validateMultipleEntries(Object value) {
        for (Object val : castToList(value)) {
            if (!isValidUrl(val)) {
                return false;
            }
        }

        return true;
    }


    private boolean isValidUrl(Object value) {
        return Objects.nonNull(value)
                && (value.toString().length() <= getMaxLength() && Pattern.matches(getSystemRegex(), value.toString()));
    }

    private Object transformMultipleValues(Object value) {
        List<Object> obj = new ArrayList<>();
        for (Object val : castToList(value)) {
            if (Objects.nonNull(val)) {
                obj.add(val);
            }
        }
        return obj;
    }
}
