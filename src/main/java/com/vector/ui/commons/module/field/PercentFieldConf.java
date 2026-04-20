package com.vector.ui.commons.module.field;

import java.util.ArrayList;
import java.util.List;
import java.util.Objects;

import com.vector.ui.commons.enums.FieldType.Name;
import com.vector.ui.commons.util.TransformerUtils;

import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Data
@EqualsAndHashCode(callSuper = false)
@ToString(callSuper = true)
public class PercentFieldConf extends ArrayFieldConf {

    private Integer noOfDecimalPlaces;

    public PercentFieldConf() {
        super(Name.PERCENT);
    }

    @Override
    public boolean isValid(Object value) {
        if (!super.isValid(value)) {
            return false;
        }

        if (isMultipleEntriesAllowed()) {
            return validateMultipleEntries(value);
        }

        return isValidPercent(value);
    }

    @Override
    public Object transformTo(Object value) {
        if (isMultipleEntriesAllowed()) {
            return transformMultipleValues(value);
        }

        return TransformerUtils.toNumber(value);
    }

    private boolean validateMultipleEntries(Object value) {
        for (Object val : castToList(value)) {
            if (!isValidPercent(val)) {
                return false;
            }
        }

        return true;
    }

    private boolean isValidPercent(Object value) {
        return Objects.nonNull(TransformerUtils.toNumber(value));
    }

    private Object transformMultipleValues(Object value) {
        List<Object> obj = new ArrayList<>();
        for (Object val : castToList(value)) {
            Number number = TransformerUtils.toNumber(val);
            if (Objects.nonNull(number)) {
                obj.add(number);
            }
        }
        return obj;
    }
}
