package com.vector.ui.commons.util;

import java.util.HashMap;
import java.util.Map;

import lombok.experimental.UtilityClass;

@UtilityClass
public class FieldLabelMapperUtil {

    public static String getSystemDefinedFieldsNameForLeads(String label) {
        Map<String, String> fieldsLabelMap = new HashMap<>();
        fieldsLabelMap.put("ID", "id");
        fieldsLabelMap.put("Created At", "createdAt");
        fieldsLabelMap.put("Updated At", "updatedAt");
        fieldsLabelMap.put("Assigned At", "assignedAt");
        fieldsLabelMap.put("Created By", "createdBy");
        fieldsLabelMap.put("Updated By", "updatedBy");
        fieldsLabelMap.put("Assigned To", "assignedTo");
        fieldsLabelMap.put("Tags", "tags");
        fieldsLabelMap.put("ID", "id");

        return fieldsLabelMap.get(label);
    }

}
