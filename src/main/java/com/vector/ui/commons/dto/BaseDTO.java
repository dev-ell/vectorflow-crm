package com.vector.ui.commons.dto;

import java.util.Date;

import lombok.Data;

@Data
public abstract class BaseDTO {

    protected Long id;

    protected Boolean isDeleted = false;

    protected Long createdBy;

    protected Long updatedBy;

    protected Date createdAt;

    protected Date updatedAt;

}
