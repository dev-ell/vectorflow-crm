package com.vector.ui.commons.dto.module;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DocumentImportRecordDetails {
    private long count;
    private List<DocumentImportRecordDTO> documentImportRecords;
}
