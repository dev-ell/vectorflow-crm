package com.vector.ui.commons.dto.query;

import java.util.List;

import com.vector.ui.commons.dto.module.ModuleLinkRenderDTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class ModuleLinksPageDTO {

    private List<ModuleLinkRenderDTO> moduleLinks;

    private Long totalModuleLinksCount;

}
