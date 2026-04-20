package com.vector.ui.commons.util;

import java.util.Date;
import java.util.Objects;

import org.apache.commons.lang3.StringUtils;

import lombok.experimental.UtilityClass;

@UtilityClass
public class TransformerUtils {

    public Boolean toBoolean(Object attributeValue) {
        if (Objects.isNull(attributeValue)) {
            return Boolean.FALSE;
        }

        if (attributeValue instanceof Boolean) {
            return (Boolean) attributeValue;
        }

        String attributeValueStr = String.valueOf(attributeValue);
        if (Boolean.FALSE.toString().equalsIgnoreCase(attributeValueStr) || Boolean.TRUE.toString().equalsIgnoreCase(attributeValueStr)) {
            return Boolean.valueOf(attributeValueStr.toLowerCase());
        }

        return Boolean.FALSE;
    }

    public Date toDate(Object attributeValue) {
        if (Objects.isNull(attributeValue)) {
            return null;
        }

        if (attributeValue instanceof Date) {
            return (Date) attributeValue;
        }

        String attributeValueStr = String.valueOf(attributeValue);
        try {
            return TimeUtils.timeStrtoDate(attributeValueStr);
        } catch (Exception ex) {
            // NO-OP
        }

        return null;
    }

    public Number toNumber(Object attributeValue) {
        if (Objects.isNull(attributeValue)) {
            return null;
        }

        if (attributeValue instanceof Number) {
            return (Number) attributeValue;
        }

        String attributeValueStr = String.valueOf(attributeValue);

        try {
            return Long.valueOf(attributeValueStr);
        } catch (Exception ex) {
            // NO-OP
        }

        try {
            return Double.valueOf(attributeValueStr);
        } catch (Exception ex) {
            // NO-OP
        }

        return null;
    }

    public String toString(Object attributeValue) {
        if (Objects.isNull(attributeValue)) {
            return null;
        }

        if (attributeValue instanceof String) {
            String attributeValueStr = (String) attributeValue;

            attributeValueStr = attributeValueStr.trim();

            if (StringUtils.isBlank(attributeValueStr)) {
                return null;
            }

            return attributeValueStr;
        }

        String attributeValueStr = String.valueOf(attributeValue);

        if (StringUtils.isBlank(attributeValueStr)) {
            return null;
        }

        return attributeValueStr;
    }

    public boolean isValidNonDecimalNumber(Object attributeValue) {
        Number transformedNumber = toNumber(attributeValue);
        if (Objects.nonNull(transformedNumber)) {
            return transformedNumber instanceof Integer || transformedNumber instanceof Long;
        }
        return false;
    }
}
