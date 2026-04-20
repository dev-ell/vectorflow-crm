package com.vector.ui.commons.util;

import java.text.DateFormat;
import java.text.SimpleDateFormat;
import java.util.Objects;
import java.util.TimeZone;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JavaType;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.util.StdDateFormat;

import lombok.experimental.UtilityClass;
import lombok.extern.slf4j.Slf4j;

@Slf4j
@UtilityClass
public class JsonUtil {

    public static final ObjectMapper MAPPER = new ObjectMapper();

    static {
        DateFormat dateFormat = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSXXX");
        dateFormat.setTimeZone(TimeZone.getTimeZone("UTC"));
        MAPPER.setDateFormat(dateFormat);
    }

    @SuppressWarnings("unchecked")
    public static <T> T readValueAsClass(Object dataObj, Class<T> targetClassRef) {
        if (Objects.isNull(dataObj) || Objects.isNull(targetClassRef)) {
            return null;
        }

        try {
            if (targetClassRef.isInstance(dataObj)) {
                return (T) dataObj;
            }

            if (dataObj instanceof String) {
                return MAPPER.readValue(((String) dataObj), targetClassRef);
            }

            return MAPPER.convertValue(dataObj, targetClassRef);
        } catch (Exception ex) {
            log.error("CAE while parsing dataObj: {} to targetClassRef: {}", dataObj, targetClassRef, ex);
        }

        return null;
    }

    public static <T> T readValueAsJavaType(String dataStr, JavaType javaType) {
        if (Objects.isNull(dataStr) || Objects.isNull(javaType)) {
            return null;
        }

        try {
            return MAPPER.readValue(dataStr, javaType);
        } catch (Exception ex) {
            log.error("CAE while parsing dataStr: {} to javaType: {}", dataStr, javaType, ex);
        }

        return null;
    }

    public static <T> T readValueAsTypeRef(String dataStr, TypeReference<T> typeRef) {
        if (Objects.isNull(dataStr) || Objects.isNull(typeRef)) {
            return null;
        }

        // Setting this because jackson was unable to parse this date format(delimiters+ timezone) 2023-09-10T09:23:24.000+00:00
        MAPPER.setDateFormat(new StdDateFormat());

        try {
            return MAPPER.readValue(dataStr, typeRef);
        } catch (Exception ex) {
            log.error("CAE while parsing dataStr: {} to typeRef: {}", dataStr, typeRef, ex);
        }

        return null;
    }

    public static String writeValueAsString(Object dataObj) {
        if (Objects.isNull(dataObj)) {
            return null;
        }

        try {
            if (dataObj instanceof String) {
                return (String) dataObj;
            }
            return MAPPER.writeValueAsString(dataObj);
        } catch (JsonProcessingException jpEx) {
            log.error("Caught an exception while serializing the dataObj: {}", dataObj, jpEx);
        }

        return null;
    }
}
