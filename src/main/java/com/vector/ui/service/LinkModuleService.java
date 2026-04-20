package com.vector.ui.service;

import jakarta.validation.constraints.NotNull;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.vector.ui.commons.dto.query.ModuleLinksPageDTO;
import com.vector.ui.commons.dto.query.SearchQuery;
import com.vector.ui.commons.enums.RefType;
import com.vector.ui.conf.feign.ApiServerFeignClient;

import lombok.extern.slf4j.Slf4j;

@Slf4j
@Service
public class LinkModuleService {

    @Autowired
    private ApiServerFeignClient apiServerFiegnClient;

    public ModuleLinksPageDTO getModuleLinkPageDTO(@NotNull Long organisationId, @NotNull SearchQuery queryObject) {
        log.info("Fetching list of module links for template id : {}", organisationId);
        return apiServerFiegnClient.getModuleLinksPage(RefType.ORGANIZATION, organisationId, queryObject).getBody();
    }

}
