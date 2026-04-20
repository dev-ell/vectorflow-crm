package com.vector.ui.commons.dto;

import java.util.Date;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrgRole {
    private Long id;
    private String name;
    private String description;
    private String type;
    private Long createdBy;
    private Long orgId;
    private Date createdAt;
    private Date updatedAt;
}

