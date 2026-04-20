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
public class IntegerFieldConf extends ArrayFieldConf {

    private int maxDigits;

    public IntegerFieldConf() {
        super(Name.INTEGER);
    }

    @Override
    public boolean isValid(Object value) {
        if (!super.isValid(value)) {
            return false;
        }

        if (isMultipleEntriesAllowed()) {
            return validateMultipleEntries(value);
        }

        return isValidInteger(value);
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
            if (!isValidInteger(val)) {
                return false;
            }
        }
        return true;
    }

    private boolean isValidInteger(Object value) {
        return TransformerUtils.isValidNonDecimalNumber(value) && value.toString().length() <= getMaxDigits();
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
