package com.vector.ui.commons.dto.module.data;

import java.text.SimpleDateFormat;
import java.util.Date;

import com.vector.ui.commons.enums.RevisionOperations;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TimelineEntryDTO {

    private String id;

    private Long orgId;

    private String documentId;

    private Long moduleId;

    private Long fieldId;

    private String type;

    private Object oldValue;

    private Object newValue;

    private RevisionOperations operationType;

    protected String userName;

    protected Long createdBy;

    private Date createdAt;

    private Date updatedAt;

    public String getDateOnly() {
        SimpleDateFormat sdf = new SimpleDateFormat("dd MMM, yyyy");
        return sdf.format(this.createdAt);
    }
}
