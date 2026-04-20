package com.vector.ui.commons.dto.query;

import com.vector.ui.commons.enums.FileSizeUnit;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FileSize {

    private Long size;
    private FileSizeUnit unit;

}
