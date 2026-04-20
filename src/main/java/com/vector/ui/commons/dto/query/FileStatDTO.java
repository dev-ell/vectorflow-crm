package com.vector.ui.commons.dto.query;

import java.util.Date;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FileStatDTO {

    private String fileUrl;

    private String fileName;

    private Long fileSize;

    private Long updatedBy;

    private Date updatedAt;

}
